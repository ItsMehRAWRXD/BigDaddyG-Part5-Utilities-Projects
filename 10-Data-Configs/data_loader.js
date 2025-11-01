/**
 * Data Loading and Batching System for Neural Network Training
 */

const { Tensor } = require('./neural_network_core.js');

class DataLoader {
    constructor(dataset, batch_size = 32, shuffle = true) {
        this.dataset = dataset;
        this.batch_size = batch_size;
        this.shuffle = shuffle;
        this.current_index = 0;
        this.indices = Array.from({ length: dataset.length }, (_, i) => i);
    }

    // Shuffle indices for random sampling
    _shuffle_indices() {
        if (this.shuffle) {
            for (let i = this.indices.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [this.indices[i], this.indices[j]] = [this.indices[j], this.indices[i]];
            }
        }
    }

    // Get next batch
    next() {
        if (this.current_index >= this.dataset.length) {
            this.current_index = 0;
            this._shuffle_indices();
        }

        const end_index = Math.min(this.current_index + this.batch_size, this.dataset.length);
        const batch_indices = this.indices.slice(this.current_index, end_index);
        
        const batch = {
            inputs: [],
            targets: []
        };

        for (const idx of batch_indices) {
            const sample = this.dataset[idx];
            batch.inputs.push(sample.input);
            batch.targets.push(sample.target);
        }

        this.current_index = end_index;
        return batch;
    }

    // Check if there are more batches
    hasNext() {
        return this.current_index < this.dataset.length;
    }

    // Reset the data loader
    reset() {
        this.current_index = 0;
        this._shuffle_indices();
    }

    // Get total number of batches
    getTotalBatches() {
        return Math.ceil(this.dataset.length / this.batch_size);
    }
}

class Dataset {
    constructor(data, targets) {
        if (data.length !== targets.length) {
            throw new Error('Data and targets must have the same length');
        }
        
        this.samples = [];
        for (let i = 0; i < data.length; i++) {
            this.samples.push({
                input: data[i],
                target: targets[i]
            });
        }
    }

    get length() {
        return this.samples.length;
    }

    get(index) {
        return this.samples[index];
    }

    // Split dataset into train and validation sets
    trainTestSplit(test_size = 0.2, random_state = null) {
        if (random_state !== null) {
            Math.random = () => {
                const x = Math.sin(random_state++) * 10000;
                return x - Math.floor(x);
            };
        }

        const shuffled = [...this.samples];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        const split_index = Math.floor(shuffled.length * (1 - test_size));
        const train_samples = shuffled.slice(0, split_index);
        const test_samples = shuffled.slice(split_index);

        const train_data = train_samples.map(s => s.input);
        const train_targets = train_samples.map(s => s.target);
        const test_data = test_samples.map(s => s.input);
        const test_targets = test_samples.map(s => s.target);

        return {
            train: new Dataset(train_data, train_targets),
            test: new Dataset(test_data, test_targets)
        };
    }
}

// Utility functions for data preprocessing
class DataPreprocessor {
    // Normalize data to zero mean and unit variance
    static normalize(data, mean = null, std = null) {
        if (!Array.isArray(data[0])) {
            // 1D data
            const values = data;
            const data_mean = mean || values.reduce((a, b) => a + b, 0) / values.length;
            const data_std = std || Math.sqrt(values.reduce((a, b) => a + Math.pow(b - data_mean, 2), 0) / values.length);
            
            return {
                normalized: values.map(x => (x - data_mean) / data_std),
                mean: data_mean,
                std: data_std
            };
        } else {
            // 2D data (features x samples)
            const features = data[0].length;
            const means = mean || new Array(features).fill(0);
            const stds = std || new Array(features).fill(1);
            
            if (!mean || !std) {
                // Calculate mean and std
                for (let i = 0; i < features; i++) {
                    const values = data.map(row => row[i]);
                    means[i] = values.reduce((a, b) => a + b, 0) / values.length;
                    stds[i] = Math.sqrt(values.reduce((a, b) => a + Math.pow(b - means[i], 2), 0) / values.length);
                }
            }
            
            const normalized = data.map(row => 
                row.map((val, i) => (val - means[i]) / stds[i])
            );
            
            return {
                normalized,
                mean: means,
                std: stds
            };
        }
    }

    // Min-max scaling to [0, 1] range
    static minMaxScale(data, min = null, max = null) {
        if (!Array.isArray(data[0])) {
            // 1D data
            const values = data;
            const data_min = min || Math.min(...values);
            const data_max = max || Math.max(...values);
            
            return {
                scaled: values.map(x => (x - data_min) / (data_max - data_min)),
                min: data_min,
                max: data_max
            };
        } else {
            // 2D data
            const features = data[0].length;
            const mins = min || new Array(features).fill(0);
            const maxs = max || new Array(features).fill(1);
            
            if (!min || !max) {
                for (let i = 0; i < features; i++) {
                    const values = data.map(row => row[i]);
                    mins[i] = Math.min(...values);
                    maxs[i] = Math.max(...values);
                }
            }
            
            const scaled = data.map(row => 
                row.map((val, i) => (val - mins[i]) / (maxs[i] - mins[i]))
            );
            
            return {
                scaled,
                min: mins,
                max: maxs
            };
        }
    }

    // One-hot encoding for categorical data
    static oneHotEncode(labels, num_classes = null) {
        const unique_labels = [...new Set(labels)];
        const num_classes_actual = num_classes || unique_labels.length;
        
        const encoded = labels.map(label => {
            const one_hot = new Array(num_classes_actual).fill(0);
            const index = unique_labels.indexOf(label);
            if (index !== -1) {
                one_hot[index] = 1;
            }
            return one_hot;
        });
        
        return {
            encoded,
            classes: unique_labels,
            num_classes: num_classes_actual
        };
    }

    // Convert data to tensors
    static toTensors(data, targets = null) {
        const input_tensors = data.map(sample => new Tensor(sample));
        
        if (targets) {
            const target_tensors = targets.map(target => new Tensor(target));
            return { inputs: input_tensors, targets: target_tensors };
        }
        
        return { inputs: input_tensors };
    }
}

// Synthetic data generators for testing
class DataGenerator {
    // Generate linear regression data
    static generateLinearRegression(n_samples = 100, n_features = 1, noise = 0.1, random_state = 42) {
        const data = [];
        const targets = [];
        
        // Set random seed
        Math.random = () => {
            const x = Math.sin(random_state++) * 10000;
            return x - Math.floor(x);
        };
        
        for (let i = 0; i < n_samples; i++) {
            const sample = [];
            let target = 0;
            
            for (let j = 0; j < n_features; j++) {
                const feature = Math.random() * 2 - 1; // [-1, 1]
                sample.push(feature);
                target += feature * (j + 1); // Linear relationship
            }
            
            target += (Math.random() - 0.5) * noise; // Add noise
            data.push(sample);
            targets.push(target);
        }
        
        return { data, targets };
    }

    // Generate classification data (XOR problem)
    static generateXOR(n_samples = 100, noise = 0.1, random_state = 42) {
        const data = [];
        const targets = [];
        
        Math.random = () => {
            const x = Math.sin(random_state++) * 10000;
            return x - Math.floor(x);
        };
        
        for (let i = 0; i < n_samples; i++) {
            const x1 = Math.random() * 2 - 1;
            const x2 = Math.random() * 2 - 1;
            
            // XOR logic
            let target = (x1 > 0) !== (x2 > 0) ? 1 : 0;
            
            // Add noise
            if (Math.random() < noise) {
                target = 1 - target;
            }
            
            data.push([x1, x2]);
            targets.push(target);
        }
        
        return { data, targets };
    }

    // Generate spiral classification data
    static generateSpiral(n_samples = 200, n_classes = 3, noise = 0.1, random_state = 42) {
        const data = [];
        const targets = [];
        
        Math.random = () => {
            const x = Math.sin(random_state++) * 10000;
            return x - Math.floor(x);
        };
        
        for (let class_id = 0; class_id < n_classes; class_id++) {
            for (let i = 0; i < n_samples / n_classes; i++) {
                const t = (i / (n_samples / n_classes)) * 4 * Math.PI;
                const r = t;
                
                const x1 = r * Math.cos(t + class_id * 2 * Math.PI / n_classes) + (Math.random() - 0.5) * noise;
                const x2 = r * Math.sin(t + class_id * 2 * Math.PI / n_classes) + (Math.random() - 0.5) * noise;
                
                data.push([x1, x2]);
                targets.push(class_id);
            }
        }
        
        return { data, targets };
    }

    // Generate circle classification data
    static generateCircles(n_samples = 200, noise = 0.1, random_state = 42) {
        const data = [];
        const targets = [];
        
        Math.random = () => {
            const x = Math.sin(random_state++) * 10000;
            return x - Math.floor(x);
        };
        
        for (let i = 0; i < n_samples; i++) {
            const angle = Math.random() * 2 * Math.PI;
            const radius = Math.random() < 0.5 ? Math.random() * 0.4 : Math.random() * 0.2 + 0.6;
            
            const x1 = radius * Math.cos(angle) + (Math.random() - 0.5) * noise;
            const x2 = radius * Math.sin(angle) + (Math.random() - 0.5) * noise;
            
            const target = radius < 0.4 ? 0 : 1;
            
            data.push([x1, x2]);
            targets.push(target);
        }
        
        return { data, targets };
    }
}

module.exports = { DataLoader, Dataset, DataPreprocessor, DataGenerator };
