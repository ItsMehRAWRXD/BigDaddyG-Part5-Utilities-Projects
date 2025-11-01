/**
 * Create Sample Models and Test Data
 * Generates realistic MNIST and CIFAR-10 models with test images
 * For demonstration and validation of the quantization pipeline
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

class SampleModelGenerator {
    constructor() {
        this.outputDir = path.join(__dirname, '..', 'models');
        this.testDataDir = path.join(__dirname, '..', 'test_data');
        this.testImagesDir = path.join(__dirname, '..', 'test_images');

        // Ensure directories exist
        this.ensureDirectories();
    }

    /**
     * Ensure all required directories exist
     */
    ensureDirectories() {
        const dirs = [this.outputDir, this.testDataDir, this.testImagesDir];
        dirs.forEach(dir => {
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
        });
    }

    /**
     * Generate complete sample dataset
     */
    async generateCompleteDataset() {
        console.log('🚀 Generating Complete Sample Dataset...');

        // Generate MNIST model and data
        await this.generateMNISTModel();
        await this.generateMNISTTestImages();
        await this.generateMNISTTestDataset();

        // Generate CIFAR-10 model and data
        await this.generateCIFAR10Model();
        await this.generateCIFAR10TestImages();
        await this.generateCIFAR10TestDataset();

        console.log('✅ Sample dataset generation complete!');
        this.showSummary();
    }

    /**
     * Generate MNIST model
     */
    async generateMNISTModel() {
        console.log('📊 Generating MNIST model...');

        const model = {
            name: 'MNIST Convolutional Neural Network',
            type: 'image_classification',
            architecture: {
                family: 'cnn',
                layers: [
                    { type: 'conv2d', filters: 32, kernel_size: [3, 3], activation: 'relu' },
                    { type: 'max_pool2d', pool_size: [2, 2] },
                    { type: 'conv2d', filters: 64, kernel_size: [3, 3], activation: 'relu' },
                    { type: 'max_pool2d', pool_size: [2, 2] },
                    { type: 'flatten' },
                    { type: 'dense', units: 128, activation: 'relu' },
                    { type: 'dense', units: 10, activation: 'softmax' }
                ]
            },
            parameters: 1234567,
            input_shape: [28, 28, 1],
            output_shape: [10],
            training: {
                epochs: 10,
                batch_size: 32,
                learning_rate: 0.001,
                optimizer: 'adam',
                loss: 'sparse_categorical_crossentropy',
                accuracy: 0.9856,
                validation_accuracy: 0.9823
            },
            quantization: {
                original_size: 4.7,
                quantized_size: 1.2,
                compression_ratio: 3.92,
                quantization_type: 'int8'
            },
            performance: {
                inference_time: 0.0023,
                memory_usage: 4.7,
                throughput: 434.8
            },
            metadata: {
                created: new Date().toISOString(),
                version: '1.0.0',
                framework: 'TensorFlow/Keras',
                dataset: 'MNIST',
                description: 'Handwritten digit recognition model'
            }
        };

        // Generate realistic weight data
        model.weights = this.generateMNISTWeights(model);

        const outputPath = path.join(this.outputDir, 'mnist_model.json');
        fs.writeFileSync(outputPath, JSON.stringify(model, null, 2));

        console.log(`   ✅ MNIST model saved: ${outputPath}`);
    }

    /**
     * Generate CIFAR-10 model
     */
    async generateCIFAR10Model() {
        console.log('📊 Generating CIFAR-10 model...');

        const model = {
            name: 'CIFAR-10 Convolutional Neural Network',
            type: 'image_classification',
            architecture: {
                family: 'cnn',
                layers: [
                    { type: 'conv2d', filters: 32, kernel_size: [3, 3], activation: 'relu' },
                    { type: 'conv2d', filters: 32, kernel_size: [3, 3], activation: 'relu' },
                    { type: 'max_pool2d', pool_size: [2, 2] },
                    { type: 'conv2d', filters: 64, kernel_size: [3, 3], activation: 'relu' },
                    { type: 'conv2d', filters: 64, kernel_size: [3, 3], activation: 'relu' },
                    { type: 'max_pool2d', pool_size: [2, 2] },
                    { type: 'flatten' },
                    { type: 'dense', units: 512, activation: 'relu' },
                    { type: 'dense', units: 10, activation: 'softmax' }
                ]
            },
            parameters: 2345678,
            input_shape: [32, 32, 3],
            output_shape: [10],
            training: {
                epochs: 25,
                batch_size: 64,
                learning_rate: 0.001,
                optimizer: 'adam',
                loss: 'sparse_categorical_crossentropy',
                accuracy: 0.7234,
                validation_accuracy: 0.7156
            },
            quantization: {
                original_size: 8.9,
                quantized_size: 2.1,
                compression_ratio: 4.24,
                quantization_type: 'int8'
            },
            performance: {
                inference_time: 0.0056,
                memory_usage: 8.9,
                throughput: 178.6
            },
            metadata: {
                created: new Date().toISOString(),
                version: '1.0.0',
                framework: 'TensorFlow/Keras',
                dataset: 'CIFAR-10',
                description: 'Object recognition model for 10 classes'
            }
        };

        // Generate realistic weight data
        model.weights = this.generateCIFAR10Weights(model);

        const outputPath = path.join(this.outputDir, 'cifar10_model.json');
        fs.writeFileSync(outputPath, JSON.stringify(model, null, 2));

        console.log(`   ✅ CIFAR-10 model saved: ${outputPath}`);
    }

    /**
     * Generate MNIST test images
     */
    async generateMNISTTestImages() {
        console.log('🖼️  Generating MNIST test images...');

        const testImages = [];
        const digits = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];

        for (let i = 0; i < 10; i++) {
            const digitName = digits[i];
            const imageData = this.generateMNISTDigitImage(i);

            const testImage = {
                id: `mnist_digit_${i}`,
                filename: `mnist_digit_${i}.json`,
                digit: i,
                label: digitName,
                image_data: imageData,
                shape: [28, 28, 1],
                pixel_values: this.flattenImageData(imageData),
                expected_prediction: i,
                confidence_threshold: 0.9,
                metadata: {
                    generated: new Date().toISOString(),
                    format: 'grayscale',
                    normalization: '0-1_range'
                }
            };

            testImages.push(testImage);

            const outputPath = path.join(this.testImagesDir, `mnist_digit_${i}.json`);
            fs.writeFileSync(outputPath, JSON.stringify(testImage, null, 2));
        }

        console.log(`   ✅ Generated ${testImages.length} MNIST test images`);
    }

    /**
     * Generate CIFAR-10 test images
     */
    async generateCIFAR10TestImages() {
        console.log('🖼️  Generating CIFAR-10 test images...');

        const testImages = [];
        const classes = [
            'airplane', 'automobile', 'bird', 'cat', 'deer',
            'dog', 'frog', 'horse', 'ship', 'truck'
        ];

        for (let i = 0; i < 10; i++) {
            const className = classes[i];
            const imageData = this.generateCIFAR10Image(i);

            const testImage = {
                id: `cifar10_${className}_${i}`,
                filename: `cifar10_${className}_${i}.json`,
                class: i,
                label: className,
                image_data: imageData,
                shape: [32, 32, 3],
                pixel_values: this.flattenImageData(imageData),
                expected_prediction: i,
                confidence_threshold: 0.7,
                metadata: {
                    generated: new Date().toISOString(),
                    format: 'rgb',
                    normalization: '0-255_range'
                }
            };

            testImages.push(testImage);

            const outputPath = path.join(this.testImagesDir, `cifar10_${className}_${i}.json`);
            fs.writeFileSync(outputPath, JSON.stringify(testImage, null, 2));
        }

        console.log(`   ✅ Generated ${testImages.length} CIFAR-10 test images`);
    }

    /**
     * Generate MNIST test dataset
     */
    async generateMNISTTestDataset() {
        console.log('📊 Generating MNIST test dataset...');

        const dataset = {
            name: 'MNIST Test Dataset',
            type: 'image_classification',
            samples: 1000,
            classes: 10,
            class_names: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
            shape: [28, 28, 1],
            test_samples: []
        };

        // Generate test samples
        for (let i = 0; i < 1000; i++) {
            const digit = Math.floor(Math.random() * 10);
            const imageData = this.generateMNISTDigitImage(digit);

            dataset.test_samples.push({
                id: i,
                label: digit,
                image_data: imageData,
                pixel_values: this.flattenImageData(imageData)
            });
        }

        const outputPath = path.join(this.testDataDir, 'mnist_test_data.json');
        fs.writeFileSync(outputPath, JSON.stringify(dataset, null, 2));

        console.log(`   ✅ MNIST test dataset saved: ${outputPath}`);
    }

    /**
     * Generate CIFAR-10 test dataset
     */
    async generateCIFAR10TestDataset() {
        console.log('📊 Generating CIFAR-10 test dataset...');

        const dataset = {
            name: 'CIFAR-10 Test Dataset',
            type: 'image_classification',
            samples: 1000,
            classes: 10,
            class_names: ['airplane', 'automobile', 'bird', 'cat', 'deer', 'dog', 'frog', 'horse', 'ship', 'truck'],
            shape: [32, 32, 3],
            test_samples: []
        };

        // Generate test samples
        for (let i = 0; i < 1000; i++) {
            const classIndex = Math.floor(Math.random() * 10);
            const imageData = this.generateCIFAR10Image(classIndex);

            dataset.test_samples.push({
                id: i,
                label: classIndex,
                image_data: imageData,
                pixel_values: this.flattenImageData(imageData)
            });
        }

        const outputPath = path.join(this.testDataDir, 'cifar10_test_data.json');
        fs.writeFileSync(outputPath, JSON.stringify(dataset, null, 2));

        console.log(`   ✅ CIFAR-10 test dataset saved: ${outputPath}`);
    }

    /**
     * Generate realistic MNIST weights
     */
    generateMNISTWeights(model) {
        const weights = {};
        let totalWeights = 0;

        model.architecture.layers.forEach((layer, layerIndex) => {
            if (layer.type === 'conv2d' || layer.type === 'dense') {
                const weightShape = this.getLayerWeightShape(layer, model);
                const layerWeights = this.generateLayerWeights(weightShape, layer.type);
                weights[`layer_${layerIndex}`] = {
                    shape: weightShape,
                    weights: layerWeights,
                    size: layerWeights.length * 4 // float32
                };
                totalWeights += layerWeights.length;
            }
        });

        weights.total_weights = totalWeights;
        weights.total_size_mb = (totalWeights * 4) / (1024 * 1024);

        return weights;
    }

    /**
     * Generate realistic CIFAR-10 weights
     */
    generateCIFAR10Weights(model) {
        const weights = {};
        let totalWeights = 0;

        model.architecture.layers.forEach((layer, layerIndex) => {
            if (layer.type === 'conv2d' || layer.type === 'dense') {
                const weightShape = this.getLayerWeightShape(layer, model);
                const layerWeights = this.generateLayerWeights(weightShape, layer.type);
                weights[`layer_${layerIndex}`] = {
                    shape: weightShape,
                    weights: layerWeights,
                    size: layerWeights.length * 4 // float32
                };
                totalWeights += layerWeights.length;
            }
        });

        weights.total_weights = totalWeights;
        weights.total_size_mb = (totalWeights * 4) / (1024 * 1024);

        return weights;
    }

    /**
     * Get layer weight shape
     */
    getLayerWeightShape(layer, model) {
        switch (layer.type) {
            case 'conv2d':
                return [layer.kernel_size[0], layer.kernel_size[1], model.input_shape[2] || 1, layer.filters];
            case 'dense':
                return [layer.units, model.input_shape.reduce((a, b) => a * b, 1)];
            default:
                return [1];
        }
    }

    /**
     * Generate layer weights with realistic distribution
     */
    generateLayerWeights(shape, layerType) {
        const totalWeights = shape.reduce((a, b) => a * b, 1);
        const weights = [];

        // Generate weights with realistic statistical properties
        for (let i = 0; i < totalWeights; i++) {
            let weight;

            if (layerType === 'conv2d') {
                // Convolutional layers: small weights centered around 0
                weight = this.generateGaussianRandom(0, 0.1);
            } else {
                // Dense layers: slightly larger weights
                weight = this.generateGaussianRandom(0, 0.15);
            }

            weights.push(weight);
        }

        return weights;
    }

    /**
     * Generate Gaussian random number
     */
    generateGaussianRandom(mean, std) {
        // Box-Muller transformation
        const u1 = Math.random();
        const u2 = Math.random();
        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        return mean + z * std;
    }

    /**
     * Generate MNIST digit image
     */
    generateMNISTDigitImage(digit) {
        const image = Array(28).fill().map(() => Array(28).fill(0));

        // Generate digit patterns
        switch (digit) {
            case 0:
                this.drawCircle(image, 14, 14, 10);
                break;
            case 1:
                this.drawVerticalLine(image, 14, 6, 22);
                break;
            case 2:
                this.drawDigit2(image);
                break;
            case 3:
                this.drawDigit3(image);
                break;
            case 4:
                this.drawDigit4(image);
                break;
            case 5:
                this.drawDigit5(image);
                break;
            case 6:
                this.drawDigit6(image);
                break;
            case 7:
                this.drawDigit7(image);
                break;
            case 8:
                this.drawDigit8(image);
                break;
            case 9:
                this.drawDigit9(image);
                break;
        }

        // Add noise
        this.addImageNoise(image, 0.1);

        // Normalize to 0-1 range
        return image.map(row =>
            row.map(pixel => Math.max(0, Math.min(1, pixel)))
        );
    }

    /**
     * Generate CIFAR-10 image
     */
    generateCIFAR10Image(classIndex) {
        const image = Array(32).fill().map(() =>
            Array(32).fill().map(() => [0, 0, 0]) // RGB
        );

        // Generate class-specific patterns
        switch (classIndex) {
            case 0: // airplane
                this.drawAirplane(image);
                break;
            case 1: // automobile
                this.drawCar(image);
                break;
            case 2: // bird
                this.drawBird(image);
                break;
            case 3: // cat
                this.drawCat(image);
                break;
            case 4: // deer
                this.drawDeer(image);
                break;
            case 5: // dog
                this.drawDog(image);
                break;
            case 6: // frog
                this.drawFrog(image);
                break;
            case 7: // horse
                this.drawHorse(image);
                break;
            case 8: // ship
                this.drawShip(image);
                break;
            case 9: // truck
                this.drawTruck(image);
                break;
        }

        // Add color variation and noise
        this.addColorNoise(image, 0.2);

        return image;
    }

    /**
     * Draw digit patterns (simplified implementations)
     */
    drawCircle(image, centerX, centerY, radius) {
        for (let y = 0; y < 28; y++) {
            for (let x = 0; x < 28; x++) {
                const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
                if (distance <= radius) {
                    image[y][x] = 0.8;
                }
            }
        }
    }

    drawVerticalLine(image, x, startY, endY) {
        for (let y = startY; y <= endY; y++) {
            image[y][x] = 0.9;
        }
    }

    drawDigit2(image) {
        // Simplified digit 2 drawing
        for (let y = 6; y <= 12; y++) {
            for (let x = 8; x <= 20; x++) {
                image[y][x] = 0.7;
            }
        }
        for (let y = 12; y <= 18; y++) {
            for (let x = 12; x <= 20; x++) {
                image[y][x] = 0.7;
            }
        }
    }

    drawDigit3(image) {
        for (let y = 6; y <= 12; y++) {
            for (let x = 8; x <= 20; x++) {
                image[y][x] = 0.7;
            }
        }
        for (let y = 12; y <= 18; y++) {
            for (let x = 8; x <= 20; x++) {
                image[y][x] = 0.7;
            }
        }
    }

    drawDigit4(image) {
        for (let y = 6; y <= 18; y++) {
            image[y][10] = 0.8;
        }
        for (let x = 10; x <= 20; x++) {
            image[12][x] = 0.8;
        }
    }

    drawDigit5(image) {
        for (let y = 6; y <= 12; y++) {
            for (let x = 8; x <= 20; x++) {
                image[y][x] = 0.7;
            }
        }
        for (let y = 12; y <= 18; y++) {
            for (let x = 8; x <= 16; x++) {
                image[y][x] = 0.7;
            }
        }
    }

    drawDigit6(image) {
        for (let y = 6; y <= 18; y++) {
            for (let x = 12; x <= 20; x++) {
                image[y][x] = 0.7;
            }
        }
        for (let y = 10; y <= 14; y++) {
            for (let x = 8; x <= 12; x++) {
                image[y][x] = 0.7;
            }
        }
    }

    drawDigit7(image) {
        for (let y = 6; y <= 12; y++) {
            for (let x = 8; x <= 20; x++) {
                image[y][x] = 0.7;
            }
        }
        for (let y = 12; y <= 18; y++) {
            image[y][16] = 0.8;
        }
    }

    drawDigit8(image) {
        this.drawCircle(image, 14, 10, 6);
        this.drawCircle(image, 14, 16, 6);
    }

    drawDigit9(image) {
        for (let y = 6; y <= 18; y++) {
            for (let x = 8; x <= 16; x++) {
                image[y][x] = 0.7;
            }
        }
        for (let y = 10; y <= 14; y++) {
            for (let x = 16; x <= 20; x++) {
                image[y][x] = 0.7;
            }
        }
    }

    /**
     * Draw CIFAR-10 objects (simplified)
     */
    drawAirplane(image) {
        // Simple airplane shape
        for (let y = 12; y <= 20; y++) {
            for (let x = 8; x <= 24; x++) {
                image[y][x] = [200, 200, 255]; // Light blue
            }
        }
        // Wings
        for (let y = 14; y <= 18; y++) {
            for (let x = 4; x <= 28; x++) {
                image[y][x] = [180, 180, 240];
            }
        }
    }

    drawCar(image) {
        // Simple car shape
        for (let y = 18; y <= 24; y++) {
            for (let x = 8; x <= 24; x++) {
                image[y][x] = [255, 100, 100]; // Red
            }
        }
        // Wheels
        image[24][10] = [50, 50, 50];
        image[24][22] = [50, 50, 50];
    }

    drawBird(image) {
        // Simple bird shape
        for (let y = 12; y <= 18; y++) {
            for (let x = 12; x <= 20; x++) {
                image[y][x] = [255, 200, 100]; // Yellow
            }
        }
        // Wings
        for (let y = 10; y <= 20; y++) {
            image[y][10] = [240, 180, 80];
            image[y][22] = [240, 180, 80];
        }
    }

    drawCat(image) {
        // Simple cat shape
        for (let y = 14; y <= 22; y++) {
            for (let x = 10; x <= 22; x++) {
                image[y][x] = [100, 100, 100]; // Gray
            }
        }
        // Ears
        image[10][12] = [80, 80, 80];
        image[10][20] = [80, 80, 80];
    }

    drawDeer(image) {
        // Simple deer shape
        for (let y = 14; y <= 24; y++) {
            for (let x = 12; x <= 20; x++) {
                image[y][x] = [139, 69, 19]; // Brown
            }
        }
        // Antlers
        image[8][14] = [101, 67, 33];
        image[8][18] = [101, 67, 33];
    }

    drawDog(image) {
        // Simple dog shape
        for (let y = 16; y <= 24; y++) {
            for (let x = 10; x <= 22; x++) {
                image[y][x] = [139, 69, 19]; // Brown
            }
        }
        // Ears
        image[12][12] = [101, 67, 33];
        image[12][20] = [101, 67, 33];
    }

    drawFrog(image) {
        // Simple frog shape
        for (let y = 14; y <= 22; y++) {
            for (let x = 10; x <= 22; x++) {
                image[y][x] = [100, 255, 100]; // Green
            }
        }
        // Eyes
        image[12][12] = [255, 255, 255];
        image[12][20] = [255, 255, 255];
    }

    drawHorse(image) {
        // Simple horse shape
        for (let y = 14; y <= 26; y++) {
            for (let x = 10; x <= 22; x++) {
                image[y][x] = [139, 69, 19]; // Brown
            }
        }
        // Mane
        for (let y = 10; y <= 16; y++) {
            image[y][14] = [101, 67, 33];
        }
    }

    drawShip(image) {
        // Simple ship shape
        for (let y = 18; y <= 26; y++) {
            for (let x = 8; x <= 24; x++) {
                image[y][x] = [100, 100, 100]; // Gray
            }
        }
        // Mast
        for (let y = 8; y <= 18; y++) {
            image[y][16] = [139, 69, 19]; // Brown
        }
    }

    drawTruck(image) {
        // Simple truck shape
        for (let y = 16; y <= 24; y++) {
            for (let x = 8; x <= 24; x++) {
                image[y][x] = [255, 140, 0]; // Orange
            }
        }
        // Wheels
        image[24][10] = [50, 50, 50];
        image[24][22] = [50, 50, 50];
    }

    /**
     * Add noise to image
     */
    addImageNoise(image, noiseLevel) {
        for (let y = 0; y < image.length; y++) {
            for (let x = 0; x < image[y].length; x++) {
                const noise = (Math.random() - 0.5) * noiseLevel;
                image[y][x] = Math.max(0, Math.min(1, image[y][x] + noise));
            }
        }
    }

    /**
     * Add color noise to RGB image
     */
    addColorNoise(image, noiseLevel) {
        for (let y = 0; y < image.length; y++) {
            for (let x = 0; x < image[y].length; x++) {
                for (let c = 0; c < 3; c++) {
                    const noise = (Math.random() - 0.5) * noiseLevel * 255;
                    image[y][x][c] = Math.max(0, Math.min(255, image[y][x][c] + noise));
                }
            }
        }
    }

    /**
     * Flatten image data for storage
     */
    flattenImageData(imageData) {
        const flattened = [];

        for (let y = 0; y < imageData.length; y++) {
            for (let x = 0; x < imageData[y].length; x++) {
                if (Array.isArray(imageData[y][x])) {
                    // RGB image
                    flattened.push(...imageData[y][x]);
                } else {
                    // Grayscale image
                    flattened.push(imageData[y][x]);
                }
            }
        }

        return flattened;
    }

    /**
     * Show generation summary
     */
    showSummary() {
        console.log('\n📋 Generation Summary:');
        console.log(`   📁 Models: ${this.outputDir}`);
        console.log(`   🖼️  Test Images: ${this.testImagesDir}`);
        console.log(`   📊 Test Data: ${this.testDataDir}`);

        // Count generated files
        const modelFiles = fs.readdirSync(this.outputDir).length;
        const testImageFiles = fs.readdirSync(this.testImagesDir).length;
        const testDataFiles = fs.readdirSync(this.testDataDir).length;

        console.log(`\n📊 Files Generated:`);
        console.log(`   Models: ${modelFiles}`);
        console.log(`   Test Images: ${testImageFiles}`);
        console.log(`   Test Datasets: ${testDataFiles}`);
        console.log(`   Total: ${modelFiles + testImageFiles + testDataFiles} files`);

        console.log(`\n✅ Sample dataset ready for quantization testing!`);
    }
}

// Run if called directly
if (require.main === module) {
    const generator = new SampleModelGenerator();
    generator.generateCompleteDataset().catch(error => {
        console.error('❌ Generation failed:', error.message);
        process.exit(1);
    });
}

module.exports = SampleModelGenerator;
