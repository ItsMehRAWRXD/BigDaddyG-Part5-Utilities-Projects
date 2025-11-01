#!/usr/bin/env python3
"""
Twin Model Configuration System
Creates identical "twin" models with systematic naming variations
Maintains architectural consistency while allowing minimal parameter variations
"""

import tensorflow as tf
import numpy as np
import json
import hashlib
from typing import Dict, List, Tuple, Any
from dataclasses import dataclass
from enum import Enum

class LayerType(Enum):
    INPUT = "input"
    DENSE = "dense"
    CONV2D = "conv2d"
    MAXPOOL2D = "maxpool2d"
    DROPOUT = "dropout"
    BATCHNORM = "batchnorm"

class ActivationType(Enum):
    RELU = "relu"
    SIGMOID = "sigmoid"
    TANH = "tanh"
    SOFTMAX = "softmax"
    LINEAR = "linear"

@dataclass
class LayerConfig:
    layer_type: LayerType
    units: int = None
    filters: int = None
    kernel_size: Tuple[int, int] = None
    activation: ActivationType = None
    dropout_rate: float = None
    padding: str = None
    strides: Tuple[int, int] = None

@dataclass
class ModelConfig:
    name: str
    layers: List[LayerConfig]
    learning_rate: float
    batch_size: int
    epochs: int
    optimizer: str
    loss_function: str
    metrics: List[str]
    random_seed: int

class TwinModelGenerator:
    """
    Generates identical twin models with systematic naming variations
    """
    
    def __init__(self, base_name: str, num_twins: int = 5):
        self.base_name = base_name
        self.num_twins = num_twins
        self.twin_models = []
        self.base_architecture = self._create_base_architecture()
        
    def _create_base_architecture(self) -> List[LayerConfig]:
        """Create the base architecture that all twins will share"""
        return [
            LayerConfig(LayerType.INPUT, units=784),  # 28x28 input
            LayerConfig(LayerType.DENSE, units=512, activation=ActivationType.RELU, dropout_rate=0.5),
            LayerConfig(LayerType.DENSE, units=256, activation=ActivationType.RELU, dropout_rate=0.5),
            LayerConfig(LayerType.DENSE, units=128, activation=ActivationType.RELU, dropout_rate=0.3),
            LayerConfig(LayerType.DENSE, units=10, activation=ActivationType.SOFTMAX)
        ]
    
    def _generate_twin_name(self, index: int) -> str:
        """Generate systematic twin names"""
        suffixes = ['_alpha', '_beta', '_gamma', '_delta', '_epsilon', 
                   '_zeta', '_eta', '_theta', '_iota', '_kappa']
        
        if index < len(suffixes):
            return f"{self.base_name}{suffixes[index]}"
        else:
            return f"{self.base_name}_twin_{index + 1}"
    
    def _apply_twin_variations(self, base_config: ModelConfig, index: int) -> ModelConfig:
        """Apply minimal variations to maintain architectural identity"""
        # Only vary non-architectural parameters
        variations = {
            'learning_rate': base_config.learning_rate * (1.0 + (index * 0.0001)),
            'batch_size': base_config.batch_size + (index * 4),
            'random_seed': base_config.random_seed + index,
            'epochs': base_config.epochs + (index * 2)
        }
        
        # Create new config with variations
        new_config = ModelConfig(
            name=self._generate_twin_name(index),
            layers=base_config.layers.copy(),  # Identical architecture
            learning_rate=variations['learning_rate'],
            batch_size=variations['batch_size'],
            epochs=variations['epochs'],
            optimizer=base_config.optimizer,
            loss_function=base_config.loss_function,
            metrics=base_config.metrics.copy(),
            random_seed=variations['random_seed']
        )
        
        return new_config
    
    def generate_twins(self) -> List[ModelConfig]:
        """Generate all twin models"""
        # Create base configuration
        base_config = ModelConfig(
            name=self.base_name,
            layers=self.base_architecture,
            learning_rate=0.001,
            batch_size=32,
            epochs=50,
            optimizer='adam',
            loss_function='categorical_crossentropy',
            metrics=['accuracy'],
            random_seed=42
        )
        
        # Generate twins
        for i in range(self.num_twins):
            twin_config = self._apply_twin_variations(base_config, i)
            self.twin_models.append(twin_config)
        
        return self.twin_models
    
    def create_model_from_config(self, config: ModelConfig) -> tf.keras.Model:
        """Create a Keras model from configuration"""
        model = tf.keras.Sequential()
        
        for layer_config in config.layers:
            if layer_config.layer_type == LayerType.INPUT:
                # Input layer is implicit in first Dense layer
                continue
            elif layer_config.layer_type == LayerType.DENSE:
                model.add(tf.keras.layers.Dense(
                    units=layer_config.units,
                    activation=layer_config.activation.value if layer_config.activation else None
                ))
                if layer_config.dropout_rate:
                    model.add(tf.keras.layers.Dropout(layer_config.dropout_rate))
            elif layer_config.layer_type == LayerType.CONV2D:
                model.add(tf.keras.layers.Conv2D(
                    filters=layer_config.filters,
                    kernel_size=layer_config.kernel_size,
                    activation=layer_config.activation.value if layer_config.activation else None,
                    padding=layer_config.padding or 'same'
                ))
            elif layer_config.layer_type == LayerType.MAXPOOL2D:
                model.add(tf.keras.layers.MaxPooling2D(
                    pool_size=layer_config.kernel_size,
                    strides=layer_config.strides
                ))
        
        return model
    
    def compile_model(self, model: tf.keras.Model, config: ModelConfig) -> tf.keras.Model:
        """Compile model with configuration parameters"""
        optimizer_map = {
            'adam': tf.keras.optimizers.Adam(learning_rate=config.learning_rate),
            'sgd': tf.keras.optimizers.SGD(learning_rate=config.learning_rate),
            'rmsprop': tf.keras.optimizers.RMSprop(learning_rate=config.learning_rate)
        }
        
        loss_map = {
            'categorical_crossentropy': 'categorical_crossentropy',
            'sparse_categorical_crossentropy': 'sparse_categorical_crossentropy',
            'binary_crossentropy': 'binary_crossentropy',
            'mse': 'mse'
        }
        
        model.compile(
            optimizer=optimizer_map.get(config.optimizer, optimizer_map['adam']),
            loss=loss_map.get(config.loss_function, 'categorical_crossentropy'),
            metrics=config.metrics
        )
        
        return model
    
    def save_model_configs(self, filename: str = "twin_models.json"):
        """Save all twin configurations to JSON file"""
        configs_data = []
        
        for model_config in self.twin_models:
            config_dict = {
                'name': model_config.name,
                'layers': [
                    {
                        'layer_type': layer.layer_type.value,
                        'units': layer.units,
                        'filters': layer.filters,
                        'kernel_size': layer.kernel_size,
                        'activation': layer.activation.value if layer.activation else None,
                        'dropout_rate': layer.dropout_rate,
                        'padding': layer.padding,
                        'strides': layer.strides
                    }
                    for layer in model_config.layers
                ],
                'learning_rate': model_config.learning_rate,
                'batch_size': model_config.batch_size,
                'epochs': model_config.epochs,
                'optimizer': model_config.optimizer,
                'loss_function': model_config.loss_function,
                'metrics': model_config.metrics,
                'random_seed': model_config.random_seed
            }
            configs_data.append(config_dict)
        
        with open(filename, 'w') as f:
            json.dump(configs_data, f, indent=2)
        
        print(f"Saved {len(self.twin_models)} twin model configurations to {filename}")
    
    def generate_model_hash(self, config: ModelConfig) -> str:
        """Generate a hash for model identity verification"""
        config_str = json.dumps({
            'layers': [
                {
                    'layer_type': layer.layer_type.value,
                    'units': layer.units,
                    'filters': layer.filters,
                    'kernel_size': layer.kernel_size,
                    'activation': layer.activation.value if layer.activation else None
                }
                for layer in config.layers
            ]
        }, sort_keys=True)
        
        return hashlib.sha256(config_str.encode()).hexdigest()[:16]
    
    def verify_twin_consistency(self) -> bool:
        """Verify that all twins have identical architectures"""
        if not self.twin_models:
            return False
        
        base_hash = self.generate_model_hash(self.twin_models[0])
        
        for i, model_config in enumerate(self.twin_models[1:], 1):
            twin_hash = self.generate_model_hash(model_config)
            if twin_hash != base_hash:
                print(f"ERROR: Twin {i} has different architecture!")
                return False
        
        print(f"SUCCESS: All {len(self.twin_models)} twins have identical architectures")
        return True
    
    def print_twin_summary(self):
        """Print a summary of all twin models"""
        print(f"\n=== TWIN MODEL SUMMARY ===")
        print(f"Base Name: {self.base_name}")
        print(f"Number of Twins: {len(self.twin_models)}")
        print(f"Architecture Hash: {self.generate_model_hash(self.twin_models[0])}")
        
        print(f"\nTwin Models:")
        for i, model_config in enumerate(self.twin_models):
            print(f"  {i+1}. {model_config.name}")
            print(f"     Learning Rate: {model_config.learning_rate:.6f}")
            print(f"     Batch Size: {model_config.batch_size}")
            print(f"     Epochs: {model_config.epochs}")
            print(f"     Random Seed: {model_config.random_seed}")
        
        print(f"\nArchitecture (identical for all twins):")
        for i, layer in enumerate(self.base_architecture):
            print(f"  {i+1}. {layer.layer_type.value}")
            if layer.units:
                print(f"     Units: {layer.units}")
            if layer.filters:
                print(f"     Filters: {layer.filters}")
            if layer.activation:
                print(f"     Activation: {layer.activation.value}")
            if layer.dropout_rate:
                print(f"     Dropout: {layer.dropout_rate}")

def main():
    """Example usage of the TwinModelGenerator"""
    # Create twin generator
    generator = TwinModelGenerator("mnist_classifier", num_twins=5)
    
    # Generate twin models
    twins = generator.generate_twins()
    
    # Verify consistency
    generator.verify_twin_consistency()
    
    # Print summary
    generator.print_twin_summary()
    
    # Save configurations
    generator.save_model_configs("mnist_twins.json")
    
    # Create and compile one example model
    example_model = generator.create_model_from_config(twins[0])
    example_model = generator.compile_model(example_model, twins[0])
    
    print(f"\nExample model summary:")
    example_model.summary()

if __name__ == "__main__":
    main()
