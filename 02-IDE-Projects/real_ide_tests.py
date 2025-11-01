#!/usr/bin/env python3
"""
Real IDE Tests
Tests actual IDE functionality without simulation
"""

import os
import sys
import time
import json
import subprocess
import tempfile
import shutil
from typing import Dict, List, Optional, Any, Tuple
from dataclasses import dataclass, asdict
from enum import Enum
from unified_notification_system import ide_notifications, NotificationAction

class TestResult(Enum):
    PASSED = "passed"
    FAILED = "failed"
    ERROR = "error"

@dataclass
class RealTestResult:
    name: str
    result: TestResult
    duration: float
    output: str
    error: Optional[str] = None
    details: Optional[Dict[str, Any]] = None

class RealIDETester:
    def __init__(self):
        self.test_dir = "D:\\real_ide_test_workspace"
        self.results: List[RealTestResult] = []
        self.setup_test_environment()
        
    def setup_test_environment(self):
        """Setup real test environment"""
        # Create test workspace
        if os.path.exists(self.test_dir):
            shutil.rmtree(self.test_dir)
        os.makedirs(self.test_dir, exist_ok=True)
        
        # Create test files
        self.create_real_test_files()
        
        ide_notifications.info(f"Real test environment created at: {self.test_dir}")
        
    def create_real_test_files(self):
        """Create real test files for testing"""
        test_files = {
            "hello.py": """
#!/usr/bin/env python3
def hello_world():
    print("Hello, World!")
    return "Hello, World!"

def add_numbers(a, b):
    return a + b

if __name__ == "__main__":
    hello_world()
    result = add_numbers(5, 3)
    print(f"5 + 3 = {result}")
""",
            "hello.js": """
function helloWorld() {
    console.log("Hello, World!");
    return "Hello, World!";
}

function addNumbers(a, b) {
    return a + b;
}

// Test execution
helloWorld();
const result = addNumbers(5, 3);
console.log(`5 + 3 = ${result}`);
""",
            "hello.html": """
<!DOCTYPE html>
<html>
<head>
    <title>Hello World</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <script>
        console.log("Hello from HTML!");
        function add(a, b) {
            return a + b;
        }
        console.log("5 + 3 =", add(5, 3));
    </script>
</body>
</html>
""",
            "test.c": """
#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    int a = 5, b = 3;
    printf("%d + %d = %d\\n", a, b, a + b);
    return 0;
}
""",
            "package.json": """
{
    "name": "real-ide-test",
    "version": "1.0.0",
    "description": "Real IDE testing project",
    "scripts": {
        "test": "python hello.py",
        "start": "node hello.js"
    },
    "dependencies": {}
}
""",
            "requirements.txt": """
requests>=2.25.0
numpy>=1.20.0
""",
            "test.py": """
import sys
import os

def test_function():
    print("Test function executed successfully!")
    return True

if __name__ == "__main__":
    print("Python test script running...")
    result = test_function()
    print(f"Test result: {result}")
""",
            "error_test.py": """
# This file has intentional syntax errors for testing
def broken_function(
    print("This should cause a syntax error"
    # Missing closing parenthesis and colon
""",
        }
        
        for filename, content in test_files.items():
            filepath = os.path.join(self.test_dir, filename)
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
                
        # Make Python files executable
        for filename in ["hello.py", "test.py"]:
            filepath = os.path.join(self.test_dir, filename)
            if os.name != 'nt':  # Unix-like systems
                os.chmod(filepath, 0o755)
                
    def run_test(self, test_name: str, test_func) -> RealTestResult:
        """Run a real test"""
        print(f"\n[REAL TEST] {test_name}")
        
        start_time = time.time()
        result = TestResult.ERROR
        output = ""
        error = None
        details = {}
        
        try:
            test_result = test_func()
            duration = time.time() - start_time
            
            if isinstance(test_result, tuple):
                success, test_output, test_details = test_result
                output = test_output
                details = test_details or {}
                result = TestResult.PASSED if success else TestResult.FAILED
            elif isinstance(test_result, bool):
                result = TestResult.PASSED if test_result else TestResult.FAILED
                output = "Test completed"
            else:
                result = TestResult.PASSED
                output = str(test_result)
                
        except Exception as e:
            duration = time.time() - start_time
            result = TestResult.ERROR
            error = str(e)
            output = f"Test failed with error: {e}"
            
        test_result = RealTestResult(
            name=test_name,
            result=result,
            duration=duration,
            output=output,
            error=error,
            details=details
        )
        
        self.results.append(test_result)
        
        # Display result
        status_icon = "[PASS]" if result == TestResult.PASSED else "[FAIL]" if result == TestResult.FAILED else "[ERROR]"
        print(f"{status_icon} {test_name}: {result.value.upper()} ({duration:.2f}s)")
        if error:
            print(f"   Error: {error}")
        if output:
            print(f"   Output: {output[:100]}{'...' if len(output) > 100 else ''}")
            
        return test_result
        
    # Real Core IDE Tests
    
    def test_real_file_creation(self) -> Tuple[bool, str, Dict]:
        """Test real file creation"""
        test_file = os.path.join(self.test_dir, "created_file.py")
        test_content = "print('File created successfully!')"
        
        try:
            with open(test_file, 'w') as f:
                f.write(test_content)
                
            # Verify file exists and has correct content
            if os.path.exists(test_file):
                with open(test_file, 'r') as f:
                    content = f.read()
                    if content == test_content:
                        return True, "File created and verified successfully", {"file_size": len(content)}
                    else:
                        return False, "File content mismatch", {}
            else:
                return False, "File was not created", {}
                
        except Exception as e:
            return False, f"File creation failed: {e}", {}
            
    def test_real_file_reading(self) -> Tuple[bool, str, Dict]:
        """Test real file reading"""
        test_file = os.path.join(self.test_dir, "hello.py")
        
        try:
            with open(test_file, 'r') as f:
                content = f.read()
                
            if len(content) > 0:
                line_count = len(content.split('\n'))
                return True, f"File read successfully: {line_count} lines", {"line_count": line_count}
            else:
                return False, "File is empty", {}
                
        except Exception as e:
            return False, f"File reading failed: {e}", {}
            
    def test_real_file_modification(self) -> Tuple[bool, str, Dict]:
        """Test real file modification"""
        test_file = os.path.join(self.test_dir, "hello.py")
        original_content = ""
        new_content = "print('File modified successfully!')\n"
        
        try:
            # Read original content
            with open(test_file, 'r') as f:
                original_content = f.read()
                
            # Write new content
            with open(test_file, 'w') as f:
                f.write(new_content)
                
            # Verify modification
            with open(test_file, 'r') as f:
                modified_content = f.read()
                
            if modified_content == new_content:
                return True, "File modified and verified successfully", {"original_size": len(original_content), "new_size": len(new_content)}
            else:
                return False, "File modification verification failed", {}
                
        except Exception as e:
            return False, f"File modification failed: {e}", {}
            
    def test_real_python_execution(self) -> Tuple[bool, str, Dict]:
        """Test real Python code execution"""
        test_file = os.path.join(self.test_dir, "test.py")
        
        try:
            result = subprocess.run(
                [sys.executable, test_file],
                capture_output=True,
                text=True,
                timeout=10,
                cwd=self.test_dir
            )
            
            if result.returncode == 0:
                return True, f"Python execution successful: {result.stdout.strip()}", {
                    "return_code": result.returncode,
                    "stdout": result.stdout,
                    "stderr": result.stderr
                }
            else:
                return False, f"Python execution failed: {result.stderr}", {
                    "return_code": result.returncode,
                    "stderr": result.stderr
                }
                
        except subprocess.TimeoutExpired:
            return False, "Python execution timed out", {}
        except Exception as e:
            return False, f"Python execution error: {e}", {}
            
    def test_real_javascript_execution(self) -> Tuple[bool, str, Dict]:
        """Test real JavaScript execution"""
        test_file = os.path.join(self.test_dir, "hello.js")
        
        try:
            # Try to run with Node.js
            result = subprocess.run(
                ["node", test_file],
                capture_output=True,
                text=True,
                timeout=10,
                cwd=self.test_dir
            )
            
            if result.returncode == 0:
                return True, f"JavaScript execution successful: {result.stdout.strip()}", {
                    "return_code": result.returncode,
                    "stdout": result.stdout,
                    "stderr": result.stderr
                }
            else:
                return False, f"JavaScript execution failed: {result.stderr}", {
                    "return_code": result.returncode,
                    "stderr": result.stderr
                }
                
        except FileNotFoundError:
            return False, "Node.js not found - cannot test JavaScript execution", {}
        except subprocess.TimeoutExpired:
            return False, "JavaScript execution timed out", {}
        except Exception as e:
            return False, f"JavaScript execution error: {e}", {}
            
    def test_real_c_compilation(self) -> Tuple[bool, str, Dict]:
        """Test real C compilation"""
        c_file = os.path.join(self.test_dir, "test.c")
        exe_file = os.path.join(self.test_dir, "test.exe" if os.name == 'nt' else "test")
        
        try:
            # Try to compile with GCC
            result = subprocess.run(
                ["gcc", "-o", exe_file, c_file],
                capture_output=True,
                text=True,
                timeout=15,
                cwd=self.test_dir
            )
            
            if result.returncode == 0:
                # Try to run the compiled executable
                run_result = subprocess.run(
                    [exe_file],
                    capture_output=True,
                    text=True,
                    timeout=5,
                    cwd=self.test_dir
                )
                
                if run_result.returncode == 0:
                    return True, f"C compilation and execution successful: {run_result.stdout.strip()}", {
                        "compile_return_code": result.returncode,
                        "run_return_code": run_result.returncode,
                        "output": run_result.stdout
                    }
                else:
                    return False, f"C compilation successful but execution failed: {run_result.stderr}", {}
            else:
                return False, f"C compilation failed: {result.stderr}", {
                    "return_code": result.returncode,
                    "stderr": result.stderr
                }
                
        except FileNotFoundError:
            return False, "GCC not found - cannot test C compilation", {}
        except subprocess.TimeoutExpired:
            return False, "C compilation timed out", {}
        except Exception as e:
            return False, f"C compilation error: {e}", {}
            
    def test_real_file_deletion(self) -> Tuple[bool, str, Dict]:
        """Test real file deletion"""
        test_file = os.path.join(self.test_dir, "created_file.py")
        
        try:
            if os.path.exists(test_file):
                os.remove(test_file)
                
                if not os.path.exists(test_file):
                    return True, "File deleted successfully", {}
                else:
                    return False, "File still exists after deletion", {}
            else:
                return False, "File does not exist for deletion", {}
                
        except Exception as e:
            return False, f"File deletion failed: {e}", {}
            
    def test_real_directory_operations(self) -> Tuple[bool, str, Dict]:
        """Test real directory operations"""
        test_dir = os.path.join(self.test_dir, "test_subdirectory")
        
        try:
            # Create directory
            os.makedirs(test_dir, exist_ok=True)
            
            # Create file in subdirectory
            test_file = os.path.join(test_dir, "subdir_file.txt")
            with open(test_file, 'w') as f:
                f.write("Subdirectory file content")
                
            # List directory contents
            contents = os.listdir(test_dir)
            
            # Remove directory and contents
            shutil.rmtree(test_dir)
            
            if not os.path.exists(test_dir):
                return True, f"Directory operations successful: created, populated, and removed", {
                    "subdir_contents": contents
                }
            else:
                return False, "Directory still exists after removal", {}
                
        except Exception as e:
            return False, f"Directory operations failed: {e}", {}
            
    def test_real_error_detection(self) -> Tuple[bool, str, Dict]:
        """Test real error detection"""
        error_file = os.path.join(self.test_dir, "error_test.py")
        
        try:
            result = subprocess.run(
                [sys.executable, "-m", "py_compile", error_file],
                capture_output=True,
                text=True,
                timeout=5,
                cwd=self.test_dir
            )
            
            if result.returncode != 0:
                # Error detected successfully
                return True, f"Error detection successful: {result.stderr.strip()}", {
                    "error_detected": True,
                    "error_message": result.stderr
                }
            else:
                return False, "Expected syntax error was not detected", {}
                
        except Exception as e:
            return False, f"Error detection test failed: {e}", {}
            
    def test_real_package_management(self) -> Tuple[bool, str, Dict]:
        """Test real package management"""
        try:
            # Test pip list command
            result = subprocess.run(
                [sys.executable, "-m", "pip", "list"],
                capture_output=True,
                text=True,
                timeout=15,
                cwd=self.test_dir
            )
            
            if result.returncode == 0:
                packages = result.stdout.strip().split('\n')
                package_count = len([p for p in packages if p.strip() and not p.startswith('Package')])
                
                return True, f"Package management successful: {package_count} packages found", {
                    "package_count": package_count,
                    "packages": packages[:10]  # First 10 packages
                }
            else:
                return False, f"Package management failed: {result.stderr}", {}
                
        except Exception as e:
            return False, f"Package management error: {e}", {}
            
    def test_real_git_operations(self) -> Tuple[bool, str, Dict]:
        """Test real git operations"""
        try:
            # Initialize git repository
            init_result = subprocess.run(
                ["git", "init"],
                capture_output=True,
                text=True,
                timeout=5,
                cwd=self.test_dir
            )
            
            if init_result.returncode == 0:
                # Add files
                add_result = subprocess.run(
                    ["git", "add", "."],
                    capture_output=True,
                    text=True,
                    timeout=5,
                    cwd=self.test_dir
                )
                
                # Configure git user (required for commits)
                subprocess.run(
                    ["git", "config", "user.email", "test@example.com"],
                    capture_output=True,
                    text=True,
                    timeout=5,
                    cwd=self.test_dir
                )
                subprocess.run(
                    ["git", "config", "user.name", "Test User"],
                    capture_output=True,
                    text=True,
                    timeout=5,
                    cwd=self.test_dir
                )
                
                # Commit
                commit_result = subprocess.run(
                    ["git", "commit", "-m", "Initial commit"],
                    capture_output=True,
                    text=True,
                    timeout=5,
                    cwd=self.test_dir
                )
                
                # Check git status
                status_result = subprocess.run(
                    ["git", "status", "--porcelain"],
                    capture_output=True,
                    text=True,
                    timeout=5,
                    cwd=self.test_dir
                )
                
                if commit_result.returncode == 0:
                    return True, f"Git operations successful: repository initialized and committed", {
                        "init_success": init_result.returncode == 0,
                        "add_success": add_result.returncode == 0,
                        "commit_success": commit_result.returncode == 0,
                        "status": status_result.stdout.strip()
                    }
                else:
                    return False, f"Git commit failed: {commit_result.stderr}", {}
            else:
                return False, f"Git initialization failed: {init_result.stderr}", {}
                
        except FileNotFoundError:
            return False, "Git not found - cannot test git operations", {}
        except Exception as e:
            return False, f"Git operations error: {e}", {}
            
    def test_real_environment_detection(self) -> Tuple[bool, str, Dict]:
        """Test real environment detection"""
        try:
            env_info = {
                "python_version": sys.version,
                "platform": sys.platform,
                "working_directory": os.getcwd(),
                "environment_variables": dict(os.environ)
            }
            
            # Check for common development tools
            tools = {}
            for tool in ["python", "node", "git", "gcc", "g++", "npm", "pip"]:
                try:
                    result = subprocess.run(
                        [tool, "--version"],
                        capture_output=True,
                        text=True,
                        timeout=5
                    )
                    tools[tool] = result.returncode == 0
                except FileNotFoundError:
                    tools[tool] = False
                    
            env_info["available_tools"] = tools
            
            return True, f"Environment detection successful: {len([t for t in tools.values() if t])} tools available", env_info
            
        except Exception as e:
            return False, f"Environment detection failed: {e}", {}
            
    def run_all_real_tests(self):
        """Run all real IDE tests"""
        print("REAL IDE TESTING SYSTEM")
        print("=======================")
        print("Testing actual IDE functionality without simulation")
        print(f"Test workspace: {self.test_dir}")
        
        # Define all real tests
        real_tests = [
            ("Real File Creation", self.test_real_file_creation),
            ("Real File Reading", self.test_real_file_reading),
            ("Real File Modification", self.test_real_file_modification),
            ("Real Python Execution", self.test_real_python_execution),
            ("Real JavaScript Execution", self.test_real_javascript_execution),
            ("Real C Compilation", self.test_real_c_compilation),
            ("Real Error Detection", self.test_real_error_detection),
            ("Real Package Management", self.test_real_package_management),
            ("Real Git Operations", self.test_real_git_operations),
            ("Real Directory Operations", self.test_real_directory_operations),
            ("Real Environment Detection", self.test_real_environment_detection),
            ("Real File Deletion", self.test_real_file_deletion),
        ]
        
        # Run all tests
        for test_name, test_func in real_tests:
            self.run_test(test_name, test_func)
            
        # Print summary
        self.print_real_test_results()
        
    def print_real_test_results(self):
        """Print real test results summary"""
        print(f"\n{'='*60}")
        print("REAL TEST RESULTS SUMMARY")
        print(f"{'='*60}")
        
        total_tests = len(self.results)
        passed_tests = len([r for r in self.results if r.result == TestResult.PASSED])
        failed_tests = len([r for r in self.results if r.result == TestResult.FAILED])
        error_tests = len([r for r in self.results if r.result == TestResult.ERROR])
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests}")
        print(f"Failed: {failed_tests}")
        print(f"Errors: {error_tests}")
        print(f"Success Rate: {(passed_tests/total_tests*100):.1f}%")
        
        # Failed tests
        if failed_tests > 0 or error_tests > 0:
            print(f"\nFailed/Error Tests:")
            for result in self.results:
                if result.result in [TestResult.FAILED, TestResult.ERROR]:
                    print(f"  - {result.name}: {result.error or result.output}")
                    
        # Export results
        self.export_real_test_results()
        
    def export_real_test_results(self):
        """Export real test results"""
        results_file = f"D:\\real_ide_test_results_{int(time.time())}.json"
        
        export_data = {
            "timestamp": time.strftime("%Y-%m-%d %H:%M:%S"),
            "test_directory": self.test_dir,
            "summary": {
                "total_tests": len(self.results),
                "passed": len([r for r in self.results if r.result == TestResult.PASSED]),
                "failed": len([r for r in self.results if r.result == TestResult.FAILED]),
                "errors": len([r for r in self.results if r.result == TestResult.ERROR]),
                "success_rate": len([r for r in self.results if r.result == TestResult.PASSED]) / len(self.results) * 100
            },
            "test_results": [asdict(result) for result in self.results]
        }
        
        with open(results_file, 'w', encoding='utf-8') as f:
            json.dump(export_data, f, indent=2, default=str)
            
        print(f"\nReal test results exported to: {results_file}")

def main():
    """Main function to run real IDE tests"""
    tester = RealIDETester()
    tester.run_all_real_tests()

if __name__ == "__main__":
    main()
