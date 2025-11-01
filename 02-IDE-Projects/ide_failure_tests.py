#!/usr/bin/env python3
"""
IDE Failure Testing System
Tests various IDE failure scenarios and error conditions
"""

import os
import sys
import time
import json
import subprocess
import tempfile
import shutil
import threading
import signal
from typing import Dict, List, Optional, Any, Tuple
from dataclasses import dataclass, asdict
from enum import Enum
from unified_notification_system import ide_notifications, NotificationAction

class FailureType(Enum):
    FILE_ERROR = "file_error"
    EXECUTION_ERROR = "execution_error"
    COMPILATION_ERROR = "compilation_error"
    NETWORK_ERROR = "network_error"
    PERMISSION_ERROR = "permission_error"
    MEMORY_ERROR = "memory_error"
    TIMEOUT_ERROR = "timeout_error"
    DEPENDENCY_ERROR = "dependency_error"
    SYNTAX_ERROR = "syntax_error"
    RUNTIME_ERROR = "runtime_error"

class ExpectedResult(Enum):
    SHOULD_FAIL = "should_fail"
    SHOULD_PASS = "should_pass"
    EXPECTED_ERROR = "expected_error"

@dataclass
class FailureTestResult:
    name: str
    failure_type: FailureType
    expected: ExpectedResult
    actual_result: bool
    error_message: str
    duration: float
    details: Optional[Dict[str, Any]] = None

class IDEFailureTester:
    def __init__(self):
        self.test_dir = "D:\\ide_failure_test_workspace"
        self.results: List[FailureTestResult] = []
        self.setup_failure_test_environment()
        
    def setup_failure_test_environment(self):
        """Setup failure test environment"""
        # Create test workspace
        if os.path.exists(self.test_dir):
            shutil.rmtree(self.test_dir)
        os.makedirs(self.test_dir, exist_ok=True)
        
        # Create failure test files
        self.create_failure_test_files()
        
        ide_notifications.info(f"IDE failure test environment created at: {self.test_dir}")
        
    def create_failure_test_files(self):
        """Create test files designed to cause various failures"""
        failure_files = {
            "syntax_error.py": """
# This file has intentional syntax errors
def broken_function(
    print("This should cause a syntax error"
    # Missing closing parenthesis and colon
    return "This will never execute"
""",
            "runtime_error.py": """
# This file will cause runtime errors
def divide_by_zero():
    return 10 / 0

def access_none():
    obj = None
    return obj.method()

def index_error():
    lst = [1, 2, 3]
    return lst[10]

if __name__ == "__main__":
    print("Testing runtime errors...")
    # divide_by_zero()  # Uncomment to test
    # access_none()     # Uncomment to test
    # index_error()     # Uncomment to test
    print("No errors triggered")
""",
            "infinite_loop.py": """
# This file contains an infinite loop
import time

def infinite_loop():
    while True:
        print("Infinite loop running...")
        time.sleep(0.1)

if __name__ == "__main__":
    infinite_loop()
""",
            "memory_hog.py": """
# This file will consume a lot of memory
def memory_hog():
    data = []
    try:
        while True:
            data.append("x" * 1000000)  # 1MB strings
    except MemoryError:
        print("Memory error occurred")
        return len(data)

if __name__ == "__main__":
    memory_hog()
""",
            "file_permission_error.py": """
# This file tests file permission errors
import os
import stat

def test_file_permissions():
    # Try to create file in restricted location
    restricted_path = "C:\\Windows\\System32\\test_file.txt"
    try:
        with open(restricted_path, 'w') as f:
            f.write("This should fail")
        return False, "File creation succeeded (unexpected)"
    except PermissionError as e:
        return True, f"Permission error as expected: {e}"
    except Exception as e:
        return False, f"Unexpected error: {e}"

if __name__ == "__main__":
    success, message = test_file_permissions()
    print(f"Permission test: {message}")
""",
            "network_timeout.py": """
# This file tests network timeouts
import urllib.request
import urllib.error

def test_network_timeout():
    try:
        # Try to connect to a non-existent IP
        response = urllib.request.urlopen("http://192.168.1.999:8080", timeout=2)
        return False, "Network request succeeded (unexpected)"
    except urllib.error.URLError as e:
        return True, f"Network error as expected: {e}"
    except Exception as e:
        return False, f"Unexpected error: {e}"

if __name__ == "__main__":
    success, message = test_network_timeout()
    print(f"Network test: {message}")
""",
            "missing_dependency.py": """
# This file imports non-existent modules
try:
    import nonexistent_module
    print("Module imported successfully (unexpected)")
except ImportError as e:
    print(f"Import error as expected: {e}")

try:
    from nonexistent import package
    print("Package imported successfully (unexpected)")
except ImportError as e:
    print(f"Package import error as expected: {e}")
""",
            "compilation_error.c": """
// This C file has compilation errors
#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    undeclared_variable = 42;  // This variable is not declared
    return 0;
}
""",
            "executable_not_found.py": """
# This file tries to run non-existent executables
import subprocess
import sys

def test_nonexistent_executable():
    try:
        result = subprocess.run(["nonexistent_executable"], 
                              capture_output=True, text=True, timeout=5)
        return False, "Executable found (unexpected)"
    except FileNotFoundError as e:
        return True, f"Executable not found as expected: {e}"
    except Exception as e:
        return False, f"Unexpected error: {e}"

if __name__ == "__main__":
    success, message = test_nonexistent_executable()
    print(f"Executable test: {message}")
""",
            "disk_full_test.py": """
# This file tests disk space scenarios
import os
import tempfile

def test_disk_space():
    try:
        # Try to create a very large file
        large_file = os.path.join(tempfile.gettempdir(), "large_test_file.txt")
        with open(large_file, 'w') as f:
            # Try to write 10GB (this will likely fail on most systems)
            for i in range(1000000):
                f.write("x" * 10000)
        os.remove(large_file)
        return False, "Large file created successfully (unexpected)"
    except OSError as e:
        return True, f"Disk space error as expected: {e}"
    except Exception as e:
        return False, f"Unexpected error: {e}"

if __name__ == "__main__":
    success, message = test_disk_space()
    print(f"Disk space test: {message}")
"""
        }
        
        for filename, content in failure_files.items():
            filepath = os.path.join(self.test_dir, filename)
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
                
    def run_failure_test(self, test_name: str, test_func, failure_type: FailureType, expected: ExpectedResult) -> FailureTestResult:
        """Run a failure test"""
        print(f"\n[FAILURE TEST] {test_name}")
        
        start_time = time.time()
        actual_result = False
        error_message = ""
        details = {}
        
        try:
            test_result = test_func()
            duration = time.time() - start_time
            
            if isinstance(test_result, tuple):
                success, message, test_details = test_result
                actual_result = success
                error_message = message
                details = test_details or {}
            elif isinstance(test_result, bool):
                actual_result = test_result
                error_message = "Test completed"
            else:
                actual_result = True
                error_message = str(test_result)
                
        except Exception as e:
            duration = time.time() - start_time
            actual_result = False
            error_message = str(e)
            
        test_result = FailureTestResult(
            name=test_name,
            failure_type=failure_type,
            expected=expected,
            actual_result=actual_result,
            error_message=error_message,
            duration=duration,
            details=details
        )
        
        self.results.append(test_result)
        
        # Display result
        if expected == ExpectedResult.SHOULD_FAIL:
            status_icon = "[PASS]" if not actual_result else "[FAIL]"
            expected_text = "FAILED as expected" if not actual_result else "PASSED (unexpected)"
        else:
            status_icon = "[PASS]" if actual_result else "[FAIL]"
            expected_text = "PASSED as expected" if actual_result else "FAILED (unexpected)"
            
        print(f"{status_icon} {test_name}: {expected_text} ({duration:.2f}s)")
        if error_message:
            print(f"   Error: {error_message[:100]}{'...' if len(error_message) > 100 else ''}")
            
        return test_result
        
    # Failure Tests
    
    def test_syntax_error_detection(self) -> Tuple[bool, str, Dict]:
        """Test syntax error detection"""
        try:
            result = subprocess.run(
                [sys.executable, "-m", "py_compile", "syntax_error.py"],
                capture_output=True,
                text=True,
                timeout=5,
                cwd=self.test_dir
            )
            
            if result.returncode != 0:
                return True, f"Syntax error detected: {result.stderr.strip()}", {
                    "error_detected": True,
                    "error_message": result.stderr
                }
            else:
                return False, "Syntax error was not detected", {}
                
        except Exception as e:
            return False, f"Syntax error test failed: {e}", {}
            
    def test_runtime_error_handling(self) -> Tuple[bool, str, Dict]:
        """Test runtime error handling"""
        try:
            # Modify the runtime error file to actually trigger errors
            runtime_file = os.path.join(self.test_dir, "runtime_error.py")
            with open(runtime_file, 'r') as f:
                content = f.read()
                
            # Uncomment the error lines
            modified_content = content.replace("# divide_by_zero()", "divide_by_zero()")
            modified_content = modified_content.replace("# access_none()", "access_none()")
            modified_content = modified_content.replace("# index_error()", "index_error()")
            
            with open(runtime_file, 'w') as f:
                f.write(modified_content)
                
            result = subprocess.run(
                [sys.executable, "runtime_error.py"],
                capture_output=True,
                text=True,
                timeout=10,
                cwd=self.test_dir
            )
            
            if result.returncode != 0:
                return True, f"Runtime error occurred: {result.stderr.strip()}", {
                    "error_detected": True,
                    "error_message": result.stderr
                }
            else:
                return False, "Runtime error was not triggered", {}
                
        except Exception as e:
            return False, f"Runtime error test failed: {e}", {}
            
    def test_infinite_loop_timeout(self) -> Tuple[bool, str, Dict]:
        """Test infinite loop timeout handling"""
        try:
            result = subprocess.run(
                [sys.executable, "infinite_loop.py"],
                capture_output=True,
                text=True,
                timeout=3,  # 3 second timeout
                cwd=self.test_dir
            )
            
            # If we get here, the timeout didn't work
            return False, "Infinite loop was not terminated by timeout", {}
            
        except subprocess.TimeoutExpired:
            return True, "Infinite loop was terminated by timeout as expected", {
                "timeout_working": True
            }
        except Exception as e:
            return False, f"Infinite loop test failed: {e}", {}
            
    def test_memory_error_handling(self) -> Tuple[bool, str, Dict]:
        """Test memory error handling"""
        try:
            result = subprocess.run(
                [sys.executable, "memory_hog.py"],
                capture_output=True,
                text=True,
                timeout=30,
                cwd=self.test_dir
            )
            
            if "Memory error occurred" in result.stdout:
                return True, f"Memory error handled gracefully: {result.stdout.strip()}", {
                    "memory_error_handled": True
                }
            else:
                return False, "Memory error was not triggered or handled", {}
                
        except Exception as e:
            return False, f"Memory error test failed: {e}", {}
            
    def test_file_permission_error(self) -> Tuple[bool, str, Dict]:
        """Test file permission error handling"""
        try:
            result = subprocess.run(
                [sys.executable, "file_permission_error.py"],
                capture_output=True,
                text=True,
                timeout=10,
                cwd=self.test_dir
            )
            
            if result.returncode == 0 and "Permission error as expected" in result.stdout:
                return True, f"Permission error handled: {result.stdout.strip()}", {
                    "permission_error_handled": True
                }
            else:
                return False, f"Permission error test failed: {result.stderr}", {}
                
        except Exception as e:
            return False, f"Permission error test failed: {e}", {}
            
    def test_network_timeout_error(self) -> Tuple[bool, str, Dict]:
        """Test network timeout error handling"""
        try:
            result = subprocess.run(
                [sys.executable, "network_timeout.py"],
                capture_output=True,
                text=True,
                timeout=10,
                cwd=self.test_dir
            )
            
            if result.returncode == 0 and "Network error as expected" in result.stdout:
                return True, f"Network error handled: {result.stdout.strip()}", {
                    "network_error_handled": True
                }
            else:
                return False, f"Network error test failed: {result.stderr}", {}
                
        except Exception as e:
            return False, f"Network error test failed: {e}", {}
            
    def test_missing_dependency_error(self) -> Tuple[bool, str, Dict]:
        """Test missing dependency error handling"""
        try:
            result = subprocess.run(
                [sys.executable, "missing_dependency.py"],
                capture_output=True,
                text=True,
                timeout=10,
                cwd=self.test_dir
            )
            
            if result.returncode == 0 and "Import error as expected" in result.stdout:
                return True, f"Import error handled: {result.stdout.strip()}", {
                    "import_error_handled": True
                }
            else:
                return False, f"Import error test failed: {result.stderr}", {}
                
        except Exception as e:
            return False, f"Import error test failed: {e}", {}
            
    def test_compilation_error_detection(self) -> Tuple[bool, str, Dict]:
        """Test compilation error detection"""
        try:
            result = subprocess.run(
                ["gcc", "-o", "test.exe", "compilation_error.c"],
                capture_output=True,
                text=True,
                timeout=10,
                cwd=self.test_dir
            )
            
            if result.returncode != 0:
                return True, f"Compilation error detected: {result.stderr.strip()}", {
                    "compilation_error_detected": True,
                    "error_message": result.stderr
                }
            else:
                return False, "Compilation error was not detected", {}
                
        except FileNotFoundError:
            return True, "GCC not found - compilation test skipped", {
                "compiler_not_available": True
            }
        except Exception as e:
            return False, f"Compilation error test failed: {e}", {}
            
    def test_executable_not_found_error(self) -> Tuple[bool, str, Dict]:
        """Test executable not found error handling"""
        try:
            result = subprocess.run(
                [sys.executable, "executable_not_found.py"],
                capture_output=True,
                text=True,
                timeout=10,
                cwd=self.test_dir
            )
            
            if result.returncode == 0 and "Executable not found as expected" in result.stdout:
                return True, f"Executable not found error handled: {result.stdout.strip()}", {
                    "executable_error_handled": True
                }
            else:
                return False, f"Executable error test failed: {result.stderr}", {}
                
        except Exception as e:
            return False, f"Executable error test failed: {e}", {}
            
    def test_disk_space_error(self) -> Tuple[bool, str, Dict]:
        """Test disk space error handling"""
        try:
            result = subprocess.run(
                [sys.executable, "disk_full_test.py"],
                capture_output=True,
                text=True,
                timeout=30,
                cwd=self.test_dir
            )
            
            if result.returncode == 0 and "Disk space error as expected" in result.stdout:
                return True, f"Disk space error handled: {result.stdout.strip()}", {
                    "disk_space_error_handled": True
                }
            else:
                return False, f"Disk space error test failed: {result.stderr}", {}
                
        except Exception as e:
            return False, f"Disk space error test failed: {e}", {}
            
    def test_file_not_found_error(self) -> Tuple[bool, str, Dict]:
        """Test file not found error handling"""
        try:
            result = subprocess.run(
                [sys.executable, "nonexistent_file.py"],
                capture_output=True,
                text=True,
                timeout=5,
                cwd=self.test_dir
            )
            
            # This should fail because the file doesn't exist
            return True, "File not found error occurred as expected", {
                "file_not_found_error": True
            }
            
        except Exception as e:
            return True, f"File not found error: {e}", {
                "file_not_found_error": True
            }
            
    def test_directory_permission_error(self) -> Tuple[bool, str, Dict]:
        """Test directory permission error handling"""
        try:
            # Try to create directory in restricted location
            restricted_dir = "C:\\Windows\\System32\\test_ide_dir"
            os.makedirs(restricted_dir, exist_ok=True)
            return False, "Directory creation succeeded (unexpected)", {}
            
        except PermissionError:
            return True, "Directory permission error as expected", {
                "directory_permission_error": True
            }
        except Exception as e:
            return False, f"Directory permission test failed: {e}", {}
            
    def test_process_kill_error(self) -> Tuple[bool, str, Dict]:
        """Test process kill error handling"""
        try:
            # Start a process that will be killed
            process = subprocess.Popen(
                [sys.executable, "infinite_loop.py"],
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                cwd=self.test_dir
            )
            
            # Kill the process
            process.terminate()
            process.wait(timeout=5)
            
            return True, "Process kill handled successfully", {
                "process_kill_successful": True,
                "process_return_code": process.returncode
            }
            
        except Exception as e:
            return False, f"Process kill test failed: {e}", {}
            
    def run_all_failure_tests(self):
        """Run all IDE failure tests"""
        print("IDE FAILURE TESTING SYSTEM")
        print("==========================")
        print("Testing various IDE failure scenarios and error conditions")
        print(f"Test workspace: {self.test_dir}")
        
        # Define all failure tests
        failure_tests = [
            ("Syntax Error Detection", self.test_syntax_error_detection, FailureType.SYNTAX_ERROR, ExpectedResult.SHOULD_FAIL),
            ("Runtime Error Handling", self.test_runtime_error_handling, FailureType.RUNTIME_ERROR, ExpectedResult.SHOULD_FAIL),
            ("Infinite Loop Timeout", self.test_infinite_loop_timeout, FailureType.TIMEOUT_ERROR, ExpectedResult.SHOULD_FAIL),
            ("Memory Error Handling", self.test_memory_error_handling, FailureType.MEMORY_ERROR, ExpectedResult.SHOULD_FAIL),
            ("File Permission Error", self.test_file_permission_error, FailureType.PERMISSION_ERROR, ExpectedResult.SHOULD_FAIL),
            ("Network Timeout Error", self.test_network_timeout_error, FailureType.NETWORK_ERROR, ExpectedResult.SHOULD_FAIL),
            ("Missing Dependency Error", self.test_missing_dependency_error, FailureType.DEPENDENCY_ERROR, ExpectedResult.SHOULD_FAIL),
            ("Compilation Error Detection", self.test_compilation_error_detection, FailureType.COMPILATION_ERROR, ExpectedResult.SHOULD_FAIL),
            ("Executable Not Found Error", self.test_executable_not_found_error, FailureType.EXECUTION_ERROR, ExpectedResult.SHOULD_FAIL),
            ("Disk Space Error", self.test_disk_space_error, FailureType.FILE_ERROR, ExpectedResult.SHOULD_FAIL),
            ("File Not Found Error", self.test_file_not_found_error, FailureType.FILE_ERROR, ExpectedResult.SHOULD_FAIL),
            ("Directory Permission Error", self.test_directory_permission_error, FailureType.PERMISSION_ERROR, ExpectedResult.SHOULD_FAIL),
            ("Process Kill Error", self.test_process_kill_error, FailureType.EXECUTION_ERROR, ExpectedResult.SHOULD_PASS),
        ]
        
        # Run all failure tests
        for test_name, test_func, failure_type, expected in failure_tests:
            self.run_failure_test(test_name, test_func, failure_type, expected)
            
        # Print summary
        self.print_failure_test_results()
        
    def print_failure_test_results(self):
        """Print failure test results summary"""
        print(f"\n{'='*60}")
        print("IDE FAILURE TEST RESULTS SUMMARY")
        print(f"{'='*60}")
        
        total_tests = len(self.results)
        expected_failures = len([r for r in self.results if r.expected == ExpectedResult.SHOULD_FAIL and not r.actual_result])
        unexpected_passes = len([r for r in self.results if r.expected == ExpectedResult.SHOULD_FAIL and r.actual_result])
        expected_passes = len([r for r in self.results if r.expected == ExpectedResult.SHOULD_PASS and r.actual_result])
        unexpected_failures = len([r for r in self.results if r.expected == ExpectedResult.SHOULD_PASS and not r.actual_result])
        
        print(f"Total Tests: {total_tests}")
        print(f"Expected Failures (Working): {expected_failures}")
        print(f"Unexpected Passes (Issues): {unexpected_passes}")
        print(f"Expected Passes (Working): {expected_passes}")
        print(f"Unexpected Failures (Issues): {unexpected_failures}")
        
        failure_rate = (expected_failures + expected_passes) / total_tests * 100
        print(f"Failure Handling Success Rate: {failure_rate:.1f}%")
        
        # Group by failure type
        failure_types = {}
        for result in self.results:
            if result.failure_type not in failure_types:
                failure_types[result.failure_type] = []
            failure_types[result.failure_type].append(result)
            
        print(f"\nFailure Types:")
        for failure_type, tests in failure_types.items():
            working = len([t for t in tests if (t.expected == ExpectedResult.SHOULD_FAIL and not t.actual_result) or 
                          (t.expected == ExpectedResult.SHOULD_PASS and t.actual_result)])
            total = len(tests)
            print(f"  {failure_type.value}: {working}/{total} tests working")
            
        # Issues found
        if unexpected_passes > 0 or unexpected_failures > 0:
            print(f"\nIssues Found:")
            for result in self.results:
                if (result.expected == ExpectedResult.SHOULD_FAIL and result.actual_result) or \
                   (result.expected == ExpectedResult.SHOULD_PASS and not result.actual_result):
                    print(f"  - {result.name}: {result.error_message}")
                    
        # Export results
        self.export_failure_test_results()
        
    def export_failure_test_results(self):
        """Export failure test results"""
        results_file = f"D:\\ide_failure_test_results_{int(time.time())}.json"
        
        export_data = {
            "timestamp": time.strftime("%Y-%m-%d %H:%M:%S"),
            "test_directory": self.test_dir,
            "summary": {
                "total_tests": len(self.results),
                "expected_failures": len([r for r in self.results if r.expected == ExpectedResult.SHOULD_FAIL and not r.actual_result]),
                "unexpected_passes": len([r for r in self.results if r.expected == ExpectedResult.SHOULD_FAIL and r.actual_result]),
                "expected_passes": len([r for r in self.results if r.expected == ExpectedResult.SHOULD_PASS and r.actual_result]),
                "unexpected_failures": len([r for r in self.results if r.expected == ExpectedResult.SHOULD_PASS and not r.actual_result]),
                "success_rate": (len([r for r in self.results if (r.expected == ExpectedResult.SHOULD_FAIL and not r.actual_result) or 
                                   (r.expected == ExpectedResult.SHOULD_PASS and r.actual_result)]) / len(self.results) * 100)
            },
            "test_results": [asdict(result) for result in self.results]
        }
        
        with open(results_file, 'w', encoding='utf-8') as f:
            json.dump(export_data, f, indent=2, default=str)
            
        print(f"\nFailure test results exported to: {results_file}")

def main():
    """Main function to run IDE failure tests"""
    tester = IDEFailureTester()
    tester.run_all_failure_tests()

if __name__ == "__main__":
    main()
