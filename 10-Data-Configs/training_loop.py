"""
PRODUCTION-READY TRAINING LOOP
Core engine for neural network training with forward/backward propagation
Zero dependencies, maximum performance, full control
"""

import time
import math
from typing import List, Dict, Any, Optional, Callable
from dataclasses import dataclass
from collections import defaultdict

@dataclass
class TrainingMetrics:
    """Training metrics container"""
    epoch: int
    batch: int
    loss: float
    accuracy: float
    learning_rate: float
    batch_time: float
    total_time: float

@dataclass
class TrainingConfig:
    """Training configuration"""
    epochs: int = 100
    batch_size: int = 32
    learning_rate: float = 0.001
    validation_split: float = 0.2
    early_stopping_patience: int = 10
    save_best_model: bool = True
    verbose: bool = True
    shuffle_data: bool = True

class TrainingLoop:
    """
    Production-ready training loop with forward/backward propagation
    Handles mini-batch training, validation, metrics, and optimization
    """
    
    def __init__(self, model, optimizer, loss_function, config: TrainingConfig):
        self.model = model
        self.optimizer = optimizer
        self.loss_function = loss_function
        self.config = config
        
        # Training state
        self.current_epoch = 0
        self.current_batch = 0
        self.best_loss = float('inf')
        self.patience_counter = 0
        self.training_start_time = 0
        
        # Metrics tracking
        self.training_history = []
        self.validation_history = []
        self.batch_metrics = []
        
        # Performance tracking
        self.total_batches_processed = 0
        self.total_samples_processed = 0
        
    def train(self, X_train, y_train, X_val=None, y_val=None) -> Dict[str, Any]:
        """
        Main training loop with forward/backward propagation
        
        Args:
            X_train: Training features
            y_train: Training labels
            X_val: Validation features (optional)
            y_val: Validation labels (optional)
            
        Returns:
            Training results and metrics
        """
        self.training_start_time = time.time()
        
        if self.config.verbose:
            print(f"[TRAINING] Starting training for {self.config.epochs} epochs")
            print(f"[TRAINING] Batch size: {self.config.batch_size}, Learning rate: {self.config.learning_rate}")
            print(f"[TRAINING] Training samples: {len(X_train)}, Validation samples: {len(X_val) if X_val is not None else 0}")
        
        # Training loop
        for epoch in range(self.config.epochs):
            self.current_epoch = epoch
            
            # Train for one epoch
            epoch_metrics = self._train_epoch(X_train, y_train)
            
            # Validation
            val_metrics = None
            if X_val is not None and y_val is not None:
                val_metrics = self._validate_epoch(X_val, y_val)
                self.validation_history.append(val_metrics)
                
                # Early stopping check
                if self._check_early_stopping(val_metrics['loss']):
                    if self.config.verbose:
                        print(f"[TRAINING] Early stopping at epoch {epoch + 1}")
                    break
            
            # Store epoch metrics
            self.training_history.append(epoch_metrics)
            
            # Progress reporting
            if self.config.verbose:
                self._report_epoch_progress(epoch_metrics, val_metrics)
        
        # Training complete
        total_time = time.time() - self.training_start_time
        
        if self.config.verbose:
            print(f"[TRAINING] Training completed in {total_time:.2f} seconds")
            print(f"[TRAINING] Total batches processed: {self.total_batches_processed}")
            print(f"[TRAINING] Total samples processed: {self.total_samples_processed}")
        
        return self._compile_training_results(total_time)
    
    def _train_epoch(self, X_train, y_train) -> Dict[str, float]:
        """Train for one epoch with mini-batch processing"""
        epoch_start_time = time.time()
        
        # Shuffle data if configured
        if self.config.shuffle_data:
            X_train, y_train = self._shuffle_data(X_train, y_train)
        
        # Mini-batch training
        num_batches = math.ceil(len(X_train) / self.config.batch_size)
        epoch_losses = []
        epoch_accuracies = []
        
        for batch_idx in range(num_batches):
            self.current_batch = batch_idx
            
            # Get batch data
            start_idx = batch_idx * self.config.batch_size
            end_idx = min(start_idx + self.config.batch_size, len(X_train))
            
            X_batch = X_train[start_idx:end_idx]
            y_batch = y_train[start_idx:end_idx]
            
            # Train on batch
            batch_metrics = self._train_batch(X_batch, y_batch)
            
            # Store batch metrics
            epoch_losses.append(batch_metrics.loss)
            epoch_accuracies.append(batch_metrics.accuracy)
            self.batch_metrics.append(batch_metrics)
            
            # Update counters
            self.total_batches_processed += 1
            self.total_samples_processed += len(X_batch)
        
        # Calculate epoch averages
        epoch_time = time.time() - epoch_start_time
        
        return {
            'epoch': self.current_epoch,
            'loss': sum(epoch_losses) / len(epoch_losses),
            'accuracy': sum(epoch_accuracies) / len(epoch_accuracies),
            'learning_rate': self.optimizer.learning_rate,
            'epoch_time': epoch_time,
            'batches_per_epoch': num_batches
        }
    
    def _train_batch(self, X_batch, y_batch) -> TrainingMetrics:
        """Train on a single batch with forward/backward propagation"""
        batch_start_time = time.time()
        
        # Forward propagation
        predictions = self.model.forward(X_batch)
        
        # Calculate loss
        loss = self.loss_function.forward(predictions, y_batch)
        
        # Calculate accuracy
        accuracy = self._calculate_accuracy(predictions, y_batch)
        
        # Backward propagation
        loss_grad = self.loss_function.backward(predictions, y_batch)
        self.model.backward(loss_grad)
        
        # Update parameters
        self.optimizer.step()
        
        # Clear gradients
        self.optimizer.zero_grad()
        
        batch_time = time.time() - batch_start_time
        total_time = time.time() - self.training_start_time
        
        return TrainingMetrics(
            epoch=self.current_epoch,
            batch=self.current_batch,
            loss=loss,
            accuracy=accuracy,
            learning_rate=self.optimizer.learning_rate,
            batch_time=batch_time,
            total_time=total_time
        )
    
    def _validate_epoch(self, X_val, y_val) -> Dict[str, float]:
        """Validate for one epoch"""
        val_start_time = time.time()
        
        # Set model to evaluation mode
        self.model.eval()
        
        # Mini-batch validation
        num_batches = math.ceil(len(X_val) / self.config.batch_size)
        val_losses = []
        val_accuracies = []
        
        for batch_idx in range(num_batches):
            start_idx = batch_idx * self.config.batch_size
            end_idx = min(start_idx + self.config.batch_size, len(X_val))
            
            X_batch = X_val[start_idx:end_idx]
            y_batch = y_val[start_idx:end_idx]
            
            # Forward pass only (no gradients)
            predictions = self.model.forward(X_batch)
            loss = self.loss_function.forward(predictions, y_batch)
            accuracy = self._calculate_accuracy(predictions, y_batch)
            
            val_losses.append(loss)
            val_accuracies.append(accuracy)
        
        # Set model back to training mode
        self.model.train()
        
        val_time = time.time() - val_start_time
        
        return {
            'epoch': self.current_epoch,
            'loss': sum(val_losses) / len(val_losses),
            'accuracy': sum(val_accuracies) / len(val_accuracies),
            'validation_time': val_time
        }
    
    def _calculate_accuracy(self, predictions, targets) -> float:
        """Calculate accuracy for classification tasks"""
        if len(predictions.shape) == 1:
            # Binary classification
            predicted_classes = (predictions > 0.5).astype(int)
            return (predicted_classes == targets).mean()
        else:
            # Multi-class classification
            predicted_classes = predictions.argmax(axis=1)
            return (predicted_classes == targets).mean()
    
    def _shuffle_data(self, X, y):
        """Shuffle training data"""
        indices = list(range(len(X)))
        import random
        random.shuffle(indices)
        return X[indices], y[indices]
    
    def _check_early_stopping(self, val_loss: float) -> bool:
        """Check if early stopping criteria is met"""
        if val_loss < self.best_loss:
            self.best_loss = val_loss
            self.patience_counter = 0
            
            # Save best model if configured
            if self.config.save_best_model:
                self._save_best_model()
        else:
            self.patience_counter += 1
        
        return self.patience_counter >= self.config.early_stopping_patience
    
    def _save_best_model(self):
        """Save the best model state"""
        # Implementation depends on model structure
        # This is a placeholder for model saving logic
        pass
    
    def _report_epoch_progress(self, epoch_metrics: Dict, val_metrics: Optional[Dict]):
        """Report training progress"""
        epoch = epoch_metrics['epoch'] + 1
        train_loss = epoch_metrics['loss']
        train_acc = epoch_metrics['accuracy']
        epoch_time = epoch_metrics['epoch_time']
        
        if val_metrics:
            val_loss = val_metrics['loss']
            val_acc = val_metrics['accuracy']
            print(f"Epoch {epoch:3d} | Train Loss: {train_loss:.4f} | Train Acc: {train_acc:.4f} | "
                  f"Val Loss: {val_loss:.4f} | Val Acc: {val_acc:.4f} | Time: {epoch_time:.2f}s")
        else:
            print(f"Epoch {epoch:3d} | Train Loss: {train_loss:.4f} | Train Acc: {train_acc:.4f} | "
                  f"Time: {epoch_time:.2f}s")
    
    def _compile_training_results(self, total_time: float) -> Dict[str, Any]:
        """Compile final training results"""
        final_train_metrics = self.training_history[-1] if self.training_history else {}
        final_val_metrics = self.validation_history[-1] if self.validation_history else {}
        
        return {
            'training_completed': True,
            'total_epochs': len(self.training_history),
            'total_time': total_time,
            'total_batches': self.total_batches_processed,
            'total_samples': self.total_samples_processed,
            'final_train_loss': final_train_metrics.get('loss', 0),
            'final_train_accuracy': final_train_metrics.get('accuracy', 0),
            'final_val_loss': final_val_metrics.get('loss', 0),
            'final_val_accuracy': final_val_metrics.get('accuracy', 0),
            'best_val_loss': self.best_loss,
            'training_history': self.training_history,
            'validation_history': self.validation_history,
            'batch_metrics': self.batch_metrics
        }
    
    def get_training_summary(self) -> str:
        """Get a summary of training results"""
        if not self.training_history:
            return "No training completed yet"
        
        final_epoch = self.training_history[-1]
        total_time = time.time() - self.training_start_time if self.training_start_time > 0 else 0
        
        summary = f"""
Training Summary:
================
Total Epochs: {len(self.training_history)}
Total Time: {total_time:.2f} seconds
Total Batches: {self.total_batches_processed}
Total Samples: {self.total_samples_processed}

Final Results:
- Train Loss: {final_epoch['loss']:.4f}
- Train Accuracy: {final_epoch['accuracy']:.4f}
- Learning Rate: {final_epoch['learning_rate']:.6f}

Performance:
- Batches per second: {self.total_batches_processed / total_time:.2f}
- Samples per second: {self.total_samples_processed / total_time:.2f}
"""
        
        if self.validation_history:
            final_val = self.validation_history[-1]
            summary += f"- Val Loss: {final_val['loss']:.4f}\n"
            summary += f"- Val Accuracy: {final_val['accuracy']:.4f}\n"
        
        return summary

# Example usage and testing
if __name__ == "__main__":
    # This would be used with your custom model, optimizer, and loss function
    print("Training Loop Ready!")
    print("Integrate with your model, optimizer, and loss function for complete ML training")