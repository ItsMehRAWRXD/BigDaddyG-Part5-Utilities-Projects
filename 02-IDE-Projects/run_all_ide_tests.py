#!/usr/bin/env python3
"""
Run All IDE Tests
Comprehensive test runner for all IDE functions and sequences
"""

import time
import sys
from ide_test_framework import IDETestFramework, TestCategory
from ide_extended_tests import IDEExtendedTests
from ide_test_sequence import IDETestSequence
from unified_notification_system import ide_notifications

class ComprehensiveIDETester:
    """Comprehensive IDE testing system"""
    
    def __init__(self):
        self.framework = IDETestFramework()
        self.extended_tests = IDEExtendedTests()
        self.test_sequence = IDETestSequence()
        self.all_results = []
        
    def run_all_core_tests(self):
        """Run all core IDE tests"""
        print("RUNNING ALL CORE IDE TESTS")
        print("==========================")
        
        # Core IDE Functions
        core_tests = [
            ("IDE Initialize", self.framework.test_ide_init, TestCategory.CORE_IDE),
            ("Open File", self.framework.test_ide_open_file, TestCategory.CORE_IDE),
            ("Save File", self.framework.test_ide_save_file, TestCategory.CORE_IDE),
            ("Save File As", self.framework.test_ide_save_file_as, TestCategory.CORE_IDE),
            ("New File", self.framework.test_ide_new_file, TestCategory.CORE_IDE),
            ("Run Code", self.framework.test_ide_run_code, TestCategory.CORE_IDE),
            ("Compile Code", self.framework.test_ide_compile_code, TestCategory.CORE_IDE),
        ]
        
        for test_name, test_func, category in core_tests:
            result = self.framework.run_test(test_name, test_func, category)
            self.all_results.append(result)
            
    def run_all_file_operation_tests(self):
        """Run all file operation tests"""
        print("\nRUNNING FILE OPERATION TESTS")
        print("=============================")
        
        file_tests = [
            ("Load Files", self.framework.test_file_manager_load_files, TestCategory.FILE_OPERATIONS),
            ("Rename File", self.framework.test_rename_file, TestCategory.FILE_OPERATIONS),
            ("Close Tab", self.framework.test_close_tab, TestCategory.FILE_OPERATIONS),
        ]
        
        for test_name, test_func, category in file_tests:
            result = self.framework.run_test(test_name, test_func, category)
            self.all_results.append(result)
            
    def run_all_compiler_tests(self):
        """Run all compiler system tests"""
        print("\nRUNNING COMPILER SYSTEM TESTS")
        print("==============================")
        
        compiler_tests = [
            ("Scan For Compilers", self.framework.test_scan_for_compilers, TestCategory.COMPILER_SYSTEM),
            ("Get Compiler For File", self.framework.test_get_compiler_for_file, TestCategory.COMPILER_SYSTEM),
            ("Compile And Link", self.framework.test_compile_and_link, TestCategory.COMPILER_SYSTEM),
            ("Show Compiler Selector", self.framework.test_show_compiler_selector, TestCategory.COMPILER_SYSTEM),
        ]
        
        for test_name, test_func, category in compiler_tests:
            result = self.framework.run_test(test_name, test_func, category)
            self.all_results.append(result)
            
    def run_all_editor_tests(self):
        """Run all editor feature tests"""
        print("\nRUNNING EDITOR FEATURE TESTS")
        print("=============================")
        
        editor_tests = [
            ("Split Editor Toggle", self.framework.test_split_editor_toggle, TestCategory.EDITOR_FEATURES),
            ("Quick Open Show", self.framework.test_quick_open_show, TestCategory.EDITOR_FEATURES),
            ("Command Palette Show", self.framework.test_command_palette_show, TestCategory.EDITOR_FEATURES),
            ("Search Panel Show", self.framework.test_search_panel_show, TestCategory.EDITOR_FEATURES),
        ]
        
        for test_name, test_func, category in editor_tests:
            result = self.framework.run_test(test_name, test_func, category)
            self.all_results.append(result)
            
    def run_all_debugger_tests(self):
        """Run all debugger tests"""
        print("\nRUNNING DEBUGGER TESTS")
        print("=======================")
        
        debugger_tests = [
            ("Start Debug", self.framework.test_start_debug, TestCategory.DEBUGGER),
            ("Debug Step Over", self.framework.test_debug_step_over, TestCategory.DEBUGGER),
            ("Debug Step Into", self.framework.test_debug_step_into, TestCategory.DEBUGGER),
            ("Debug Continue", self.framework.test_debug_continue, TestCategory.DEBUGGER),
            ("Toggle Breakpoint", self.framework.test_toggle_breakpoint, TestCategory.DEBUGGER),
        ]
        
        for test_name, test_func, category in debugger_tests:
            result = self.framework.run_test(test_name, test_func, category)
            self.all_results.append(result)
            
    def run_all_git_tests(self):
        """Run all git operation tests"""
        print("\nRUNNING GIT OPERATION TESTS")
        print("============================")
        
        git_tests = [
            ("Git Save Progress", self.framework.test_git_save_progress, TestCategory.GIT_OPERATIONS),
            ("Git Undo Changes", self.framework.test_git_undo_changes, TestCategory.GIT_OPERATIONS),
            ("Git View History", self.framework.test_git_view_history, TestCategory.GIT_OPERATIONS),
            ("Git Share Code", self.framework.test_git_share_code, TestCategory.GIT_OPERATIONS),
        ]
        
        for test_name, test_func, category in git_tests:
            result = self.framework.run_test(test_name, test_func, category)
            self.all_results.append(result)
            
    def run_all_ai_tests(self):
        """Run all AI feature tests"""
        print("\nRUNNING AI FEATURE TESTS")
        print("========================")
        
        ai_tests = [
            ("Send AI Message", self.framework.test_send_ai_message, TestCategory.AI_FEATURES),
            ("Explain Code", self.framework.test_explain_code, TestCategory.AI_FEATURES),
            ("Optimize Code", self.framework.test_optimize_code, TestCategory.AI_FEATURES),
            ("Generate Function", self.framework.test_generate_function, TestCategory.AI_FEATURES),
            ("Review Code", self.framework.test_review_code, TestCategory.AI_FEATURES),
        ]
        
        for test_name, test_func, category in ai_tests:
            result = self.framework.run_test(test_name, test_func, category)
            self.all_results.append(result)
            
    def run_all_extended_tests(self):
        """Run all extended feature tests"""
        print("\nRUNNING EXTENDED FEATURE TESTS")
        print("===============================")
        
        # Collaboration Tests
        collaboration_tests = [
            ("Live Share Create Session", self.extended_tests.test_live_share_create_session, TestCategory.COLLABORATION),
            ("Live Share Join Session", self.extended_tests.test_live_share_join_session, TestCategory.COLLABORATION),
            ("Code Review Add Comment", self.extended_tests.test_code_review_add_comment, TestCategory.COLLABORATION),
        ]
        
        # Package Management Tests
        package_tests = [
            ("Package Browser Show", self.extended_tests.test_pkg_browser_show, TestCategory.PACKAGE_MANAGEMENT),
            ("Package Browser Search", self.extended_tests.test_pkg_browser_search, TestCategory.PACKAGE_MANAGEMENT),
            ("Package Browser Install", self.extended_tests.test_pkg_browser_install, TestCategory.PACKAGE_MANAGEMENT),
        ]
        
        # Remote Development Tests
        remote_tests = [
            ("Remote Dev Connect SSH", self.extended_tests.test_remote_dev_connect_ssh, TestCategory.REMOTE_DEVELOPMENT),
            ("Remote Dev Connect WSL", self.extended_tests.test_remote_dev_connect_wsl, TestCategory.REMOTE_DEVELOPMENT),
            ("Remote Dev Connect Container", self.extended_tests.test_remote_dev_connect_container, TestCategory.REMOTE_DEVELOPMENT),
        ]
        
        # Cloud & Sync Tests
        cloud_tests = [
            ("Cloud Sync Settings", self.extended_tests.test_cloud_sync_sync_settings, TestCategory.CLOUD_SYNC),
            ("Cloud Sync Workspace", self.extended_tests.test_cloud_sync_sync_workspace, TestCategory.CLOUD_SYNC),
        ]
        
        # Search & Intelligence Tests
        search_tests = [
            ("Index Codebase", self.extended_tests.test_index_codebase, TestCategory.SEARCH_INTELLIGENCE),
            ("Find Symbol", self.extended_tests.test_find_symbol, TestCategory.SEARCH_INTELLIGENCE),
            ("Semantic Search", self.extended_tests.test_semantic_search, TestCategory.SEARCH_INTELLIGENCE),
            ("Analyze Project", self.extended_tests.test_analyze_project, TestCategory.SEARCH_INTELLIGENCE),
        ]
        
        # Testing & Profiling Tests
        testing_tests = [
            ("Run Tests", self.extended_tests.test_run_tests, TestCategory.TESTING_PROFILING),
            ("Profile Code", self.extended_tests.test_profile_code, TestCategory.TESTING_PROFILING),
            ("Run Specific Tests", self.extended_tests.test_run_specific_tests, TestCategory.TESTING_PROFILING),
        ]
        
        # Docker & Database Tests
        docker_tests = [
            ("Docker Build Image", self.extended_tests.test_docker_build_image, TestCategory.DOCKER_DATABASE),
            ("Docker Run Container", self.extended_tests.test_docker_run_container, TestCategory.DOCKER_DATABASE),
            ("DB Connect Database", self.extended_tests.test_db_connect_database, TestCategory.DOCKER_DATABASE),
            ("DB Explorer Show", self.extended_tests.test_db_explorer_show, TestCategory.DOCKER_DATABASE),
        ]
        
        # Terminal & Utilities Tests
        terminal_tests = [
            ("Toggle Terminal", self.extended_tests.test_toggle_terminal, TestCategory.TERMINAL),
            ("Run Terminal Command", self.extended_tests.test_run_terminal_command, TestCategory.TERMINAL),
            ("Markdown Preview Toggle", self.extended_tests.test_markdown_preview_toggle, TestCategory.UTILITIES),
            ("REST Client Open", self.extended_tests.test_rest_client_open, TestCategory.UTILITIES),
            ("Open Calculator", self.extended_tests.test_open_calculator, TestCategory.UTILITIES),
        ]
        
        # Run all extended tests
        all_extended_tests = [
            collaboration_tests,
            package_tests,
            remote_tests,
            cloud_tests,
            search_tests,
            testing_tests,
            docker_tests,
            terminal_tests
        ]
        
        for test_group in all_extended_tests:
            for test_name, test_func, category in test_group:
                result = self.extended_tests.run_test(test_name, test_func, category)
                self.all_results.append(result)
                
    def run_test_sequences(self):
        """Run test sequences"""
        print("\nRUNNING TEST SEQUENCES")
        print("======================")
        
        # Run quick test sequence
        print("\nRunning quick test sequence...")
        if self.test_sequence.run_quick_test_sequence():
            print("✅ Quick test sequence completed successfully!")
        else:
            print("❌ Quick test sequence failed!")
            
    def print_comprehensive_results(self):
        """Print comprehensive test results"""
        print("\n" + "="*80)
        print("COMPREHENSIVE IDE TEST RESULTS")
        print("="*80)
        
        total_tests = len(self.all_results)
        passed_tests = len([r for r in self.all_results if r.status.value == "passed"])
        failed_tests = len([r for r in self.all_results if r.status.value == "failed"])
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests}")
        print(f"Failed: {failed_tests}")
        print(f"Success Rate: {(passed_tests/total_tests*100):.1f}%")
        
        # Results by category
        print(f"\nResults by Category:")
        categories = {}
        for result in self.all_results:
            category = result.category.value
            if category not in categories:
                categories[category] = {"total": 0, "passed": 0}
            categories[category]["total"] += 1
            if result.status.value == "passed":
                categories[category]["passed"] += 1
                
        for category, stats in categories.items():
            success_rate = (stats["passed"]/stats["total"]*100) if stats["total"] > 0 else 0
            print(f"  {category.replace('_', ' ').title()}: {stats['passed']}/{stats['total']} ({success_rate:.1f}%)")
        
        # Failed tests
        if failed_tests > 0:
            print(f"\nFailed Tests:")
            for result in self.all_results:
                if result.status.value == "failed":
                    print(f"  - {result.name}: {result.error_message}")
                    
        # Export results
        self.export_comprehensive_results()
        
    def export_comprehensive_results(self):
        """Export comprehensive test results"""
        import json
        from dataclasses import asdict
        
        results_file = f"D:\\comprehensive_ide_test_results_{int(time.time())}.json"
        
        export_data = {
            "timestamp": time.strftime("%Y-%m-%d %H:%M:%S"),
            "summary": {
                "total_tests": len(self.all_results),
                "passed": len([r for r in self.all_results if r.status.value == "passed"]),
                "failed": len([r for r in self.all_results if r.status.value == "failed"]),
                "success_rate": len([r for r in self.all_results if r.status.value == "passed"]) / len(self.all_results) * 100
            },
            "test_results": [asdict(result) for result in self.all_results]
        }
        
        with open(results_file, 'w', encoding='utf-8') as f:
            json.dump(export_data, f, indent=2, default=str)
            
        print(f"\nComprehensive test results exported to: {results_file}")
        
    def run_all_tests(self):
        """Run all IDE tests"""
        print("COMPREHENSIVE IDE TESTING SYSTEM")
        print("=================================")
        print("Testing all IDE functions as specified:")
        print("- Core IDE Functions")
        print("- File Operations")
        print("- Compiler System")
        print("- Editor Features")
        print("- Debugger")
        print("- Git Operations")
        print("- AI Features")
        print("- Collaboration")
        print("- Package Management")
        print("- Remote Development")
        print("- Cloud & Sync")
        print("- Search & Intelligence")
        print("- Testing & Profiling")
        print("- Docker & Database")
        print("- Terminal & Utilities")
        print("- Test Sequences")
        print("\nStarting comprehensive testing...")
        
        try:
            # Run all test categories
            self.run_all_core_tests()
            self.run_all_file_operation_tests()
            self.run_all_compiler_tests()
            self.run_all_editor_tests()
            self.run_all_debugger_tests()
            self.run_all_git_tests()
            self.run_all_ai_tests()
            self.run_all_extended_tests()
            self.run_test_sequences()
            
            # Print comprehensive results
            self.print_comprehensive_results()
            
            print("\n🎉 COMPREHENSIVE IDE TESTING COMPLETED!")
            
        except KeyboardInterrupt:
            print("\nTesting interrupted by user")
        except Exception as e:
            print(f"\nTesting failed: {e}")

def main():
    """Main function"""
    tester = ComprehensiveIDETester()
    
    if len(sys.argv) > 1:
        test_type = sys.argv[1].lower()
        
        if test_type == "core":
            tester.run_all_core_tests()
        elif test_type == "extended":
            tester.run_all_extended_tests()
        elif test_type == "sequence":
            tester.run_test_sequences()
        else:
            print(f"Unknown test type: {test_type}")
            print("Available types: core, extended, sequence, or all")
    else:
        # Run all tests
        tester.run_all_tests()

if __name__ == "__main__":
    main()
