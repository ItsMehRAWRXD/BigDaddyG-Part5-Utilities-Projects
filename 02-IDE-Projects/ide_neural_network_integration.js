/**
 * IDE Neural Network Integration - Real Backpropagation Capabilities
 * Integrates the working neural network demo into the IDE system
 */

class IDENeuralNetwork {
    constructor() {
        this.models = new Map();
        this.trainingHistory = new Map();
        this.isTraining = false;
    }

    // Create a new neural network model
    createModel(name, inputSize, hiddenSizes = [8], outputSize, activation = 'sigmoid') {
        const model = new SimpleNeuralNetwork(inputSize, hiddenSizes[0], outputSize);
        this.models.set(name, model);
        this.trainingHistory.set(name, []);
        return model;
    }

    // Train a model with real backpropagation
    async trainModel(name, trainingData, epochs = 100, learningRate = 0.1, verbose = true) {
        const model = this.models.get(name);
        if (!model) {
            throw new Error(`Model '${name}' not found`);
        }

        this.isTraining = true;
        const history = this.trainingHistory.get(name);
        
        if (verbose) {
            console.log(`Training model '${name}' for ${epochs} epochs...`);
        }

        for (let epoch = 0; epoch < epochs; epoch++) {
            let totalLoss = 0;
            
            for (const sample of trainingData) {
                const input = new SimpleTensor(sample.input);
                const target = new SimpleTensor(sample.target);
                const loss = model.train(input, target, learningRate);
                totalLoss += loss;
            }
            
            const avgLoss = totalLoss / trainingData.length;
            history.push({ epoch, loss: avgLoss });
            
            if (verbose && epoch % Math.floor(epochs / 10) === 0) {
                console.log(`Epoch ${epoch}: Loss = ${avgLoss.toFixed(4)}`);
            }
        }

        this.isTraining = false;
        return history;
    }

    // Make predictions with a trained model
    predict(name, inputData) {
        const model = this.models.get(name);
        if (!model) {
            throw new Error(`Model '${name}' not found`);
        }

        const input = new SimpleTensor(inputData);
        return model.predict(input);
    }

    // Get training history for visualization
    getTrainingHistory(name) {
        return this.trainingHistory.get(name) || [];
    }

    // List all available models
    listModels() {
        return Array.from(this.models.keys());
    }

    // Delete a model
    deleteModel(name) {
        this.models.delete(name);
        this.trainingHistory.delete(name);
    }

    // Export model data
    exportModel(name) {
        const model = this.models.get(name);
        if (!model) {
            throw new Error(`Model '${name}' not found`);
        }

        return {
            name,
            w1: model.w1.data,
            b1: model.b1.data,
            w2: model.w2.data,
            b2: model.b2.data,
            trainingHistory: this.trainingHistory.get(name)
        };
    }

    // Import model data
    importModel(modelData) {
        const model = new SimpleNeuralNetwork(2, 4, 1); // Default architecture
        model.w1.data = modelData.w1;
        model.b1.data = modelData.b1;
        model.w2.data = modelData.w2;
        model.b2.data = modelData.b2;
        
        this.models.set(modelData.name, model);
        this.trainingHistory.set(modelData.name, modelData.trainingHistory || []);
    }
}

// IDE Integration Functions
class IDEIntegration {
    constructor() {
        this.neuralNetwork = new IDENeuralNetwork();
        this.setupIDEHandlers();
    }

    setupIDEHandlers() {
        // Add neural network capabilities to IDE
        if (typeof window !== 'undefined') {
            window.neuralNetwork = this.neuralNetwork;
            window.createNeuralModel = (name, inputSize, hiddenSizes, outputSize) => {
                return this.neuralNetwork.createModel(name, inputSize, hiddenSizes, outputSize);
            };
            window.trainNeuralModel = (name, data, epochs, lr) => {
                return this.neuralNetwork.trainModel(name, data, epochs, lr);
            };
            window.predictNeuralModel = (name, input) => {
                return this.neuralNetwork.predict(name, input);
            };
        }
    }

    // Generate sample datasets for testing
    generateXORData(samples = 100) {
        const data = [];
        for (let i = 0; i < samples; i++) {
            const a = Math.random() > 0.5 ? 1 : 0;
            const b = Math.random() > 0.5 ? 1 : 0;
            const result = a !== b ? 1 : 0;
            data.push({ input: [a, b], target: [result] });
        }
        return data;
    }

    generateLinearData(samples = 100) {
        const data = [];
        for (let i = 0; i < samples; i++) {
            const x = (Math.random() - 0.5) * 4;
            const y = x + (Math.random() - 0.5) * 0.2;
            data.push({ input: [x], target: [y] });
        }
        return data;
    }

    generateSpiralData(samples = 200, classes = 3) {
        const data = [];
        for (let classId = 0; classId < classes; classId++) {
            for (let i = 0; i < samples / classes; i++) {
                const t = (i / (samples / classes)) * 4 * Math.PI;
                const r = t;
                const x1 = r * Math.cos(t + classId * 2 * Math.PI / classes);
                const x2 = r * Math.sin(t + classId * 2 * Math.PI / classes);
                data.push({ input: [x1, x2], target: [classId] });
            }
        }
        return data;
    }

    // Quick demo functions
    async runXORDemo() {
        console.log('🚀 Running XOR Demo in IDE...');
        
        const model = this.neuralNetwork.createModel('xor_demo', 2, [4], 1);
        const data = this.generateXORData(50);
        
        await this.neuralNetwork.trainModel('xor_demo', data, 500, 0.5, true);
        
        // Test predictions
        const testCases = [[0, 0], [0, 1], [1, 0], [1, 1]];
        console.log('\nXOR Predictions:');
        for (const test of testCases) {
            const pred = this.neuralNetwork.predict('xor_demo', test);
            const expected = test[0] !== test[1] ? 1 : 0;
            console.log(`Input: [${test.join(', ')}] -> Predicted: ${pred[0].toFixed(3)} (Expected: ${expected})`);
        }
        
        return this.neuralNetwork.getTrainingHistory('xor_demo');
    }

    async runRegressionDemo() {
        console.log('📈 Running Regression Demo in IDE...');
        
        const model = this.neuralNetwork.createModel('regression_demo', 1, [8], 1);
        const data = this.generateLinearData(100);
        
        await this.neuralNetwork.trainModel('regression_demo', data, 300, 0.01, true);
        
        // Test predictions
        const testCases = [-1, -0.5, 0, 0.5, 1];
        console.log('\nRegression Predictions:');
        for (const test of testCases) {
            const pred = this.neuralNetwork.predict('regression_demo', [test]);
            console.log(`Input: [${test}] -> Predicted: ${pred[0].toFixed(3)} (Expected: ~${test})`);
        }
        
        return this.neuralNetwork.getTrainingHistory('regression_demo');
    }

    // Performance monitoring
    getModelPerformance(name) {
        const history = this.neuralNetwork.getTrainingHistory(name);
        if (history.length === 0) return null;
        
        const initialLoss = history[0].loss;
        const finalLoss = history[history.length - 1].loss;
        const improvement = ((initialLoss - finalLoss) / initialLoss) * 100;
        
        return {
            initialLoss,
            finalLoss,
            improvement: improvement.toFixed(2) + '%',
            epochs: history.length,
            isTraining: this.neuralNetwork.isTraining
        };
    }

    // Batch operations
    async runAllDemos() {
        console.log('🎯 Running All Neural Network Demos in IDE...');
        
        const results = {};
        
        try {
            results.xor = await this.runXORDemo();
        } catch (error) {
            console.error('XOR Demo failed:', error);
        }
        
        try {
            results.regression = await this.runRegressionDemo();
        } catch (error) {
            console.error('Regression Demo failed:', error);
        }
        
        return results;
    }
}

// Export for use in IDE
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { IDENeuralNetwork, IDEIntegration };
} else if (typeof window !== 'undefined') {
    window.IDENeuralNetwork = IDENeuralNetwork;
    window.IDEIntegration = IDEIntegration;
}

// Auto-initialize if in browser
if (typeof window !== 'undefined') {
    const ideIntegration = new IDEIntegration();
    console.log('🧠 Neural Network capabilities integrated into IDE');
    console.log('Available functions: createNeuralModel, trainNeuralModel, predictNeuralModel');
    console.log('Run ideIntegration.runAllDemos() to see capabilities');
}
