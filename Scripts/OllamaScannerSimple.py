#!/usr/bin/env python3
"""
Simple Ollama Scanner - No Dependencies
Scans for online Ollama instances using only built-in modules
"""

import socket
import json
import threading
import time
from concurrent.futures import ThreadPoolExecutor
import urllib.request
import urllib.error

class SimpleOllamaScanner:
    def __init__(self):
        self.found_instances = []
        self.default_ports = [11434, 8080, 3000, 8000, 5000, 11435, 11436]
        self.common_ips = [
            "127.0.0.1", "localhost", "0.0.0.0",
            "192.168.1.1", "192.168.0.1", "192.168.1.100",
            "10.0.0.1", "172.16.0.1"
        ]
        
    def scan_port(self, host, port, timeout=2):
        """Scan a single port"""
        try:
            sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            sock.settimeout(timeout)
            result = sock.connect_ex((host, port))
            sock.close()
            return result == 0
        except:
            return False
    
    def check_ollama_endpoint(self, host, port):
        """Check if an endpoint is running Ollama using urllib"""
        try:
            url = f"http://{host}:{port}"
            
            # Check Ollama API endpoints
            endpoints = [
                "/api/tags",  # List models
                "/api/version",  # Version info
                "/api/ps",  # Running processes
                "/",  # Root endpoint
            ]
            
            for endpoint in endpoints:
                try:
                    full_url = f"{url}{endpoint}"
                    req = urllib.request.Request(full_url)
                    req.add_header('User-Agent', 'OllamaScanner/1.0')
                    
                    with urllib.request.urlopen(req, timeout=3) as response:
                        if response.status == 200:
                            data = response.read().decode('utf-8')
                            return {
                                "host": host,
                                "port": port,
                                "url": url,
                                "endpoint": endpoint,
                                "status": response.status,
                                "response": data[:200] if len(data) > 200 else data
                            }
                except:
                    continue
                    
        except Exception as e:
            pass
        return None
    
    def scan_local_network(self):
        """Scan local network for Ollama instances"""
        print("🔍 Scanning local network for Ollama instances...")
        
        # Scan common local IPs
        for ip in self.common_ips:
            for port in self.default_ports:
                if self.scan_port(ip, port):
                    print(f"✅ Found open port: {ip}:{port}")
                    ollama_info = self.check_ollama_endpoint(ip, port)
                    if ollama_info:
                        self.found_instances.append(ollama_info)
                        print(f"🚀 Ollama instance found: {ollama_info['url']}")
                        print(f"   Endpoint: {ollama_info['endpoint']}")
                        print(f"   Response: {ollama_info['response'][:100]}...")
                        print()
    
    def scan_port_range(self, start_ip, end_ip, ports=None):
        """Scan a range of IPs"""
        if ports is None:
            ports = self.default_ports
            
        print(f"🔍 Scanning IP range {start_ip}-{end_ip} on ports {ports}")
        
        # Generate IP range
        start_parts = start_ip.split('.')
        end_parts = end_ip.split('.')
        
        start_last = int(start_parts[-1])
        end_last = int(end_parts[-1])
        
        base_ip = '.'.join(start_parts[:-1])
        
        with ThreadPoolExecutor(max_workers=20) as executor:
            futures = []
            
            for i in range(start_last, end_last + 1):
                ip = f"{base_ip}.{i}"
                for port in ports:
                    future = executor.submit(self.scan_single_target, ip, port)
                    futures.append(future)
            
            # Wait for all scans to complete
            for future in futures:
                try:
                    result = future.result(timeout=5)
                    if result:
                        self.found_instances.append(result)
                except:
                    pass
    
    def scan_single_target(self, host, port):
        """Scan a single target"""
        if self.scan_port(host, port):
            return self.check_ollama_endpoint(host, port)
        return None
    
    def scan_common_ports(self):
        """Scan common Ollama ports on localhost"""
        print("🔍 Scanning common Ollama ports...")
        
        for port in self.default_ports:
            if self.scan_port("127.0.0.1", port):
                print(f"✅ Port {port} is open on localhost")
                ollama_info = self.check_ollama_endpoint("127.0.0.1", port)
                if ollama_info:
                    self.found_instances.append(ollama_info)
                    print(f"🚀 Ollama found on localhost:{port}")
                    print(f"   Response: {ollama_info['response'][:100]}...")
                    print()
    
    def get_models(self, instance):
        """Get available models from an Ollama instance"""
        try:
            url = f"{instance['url']}/api/tags"
            req = urllib.request.Request(url)
            req.add_header('User-Agent', 'OllamaScanner/1.0')
            
            with urllib.request.urlopen(req, timeout=5) as response:
                if response.status == 200:
                    data = json.loads(response.read().decode('utf-8'))
                    return data.get('models', [])
        except:
            pass
        return []
    
    def test_model_generation(self, instance, model_name="llama2"):
        """Test if we can generate text from a model"""
        try:
            url = f"{instance['url']}/api/generate"
            payload = {
                "model": model_name,
                "prompt": "Hello, are you working?",
                "stream": False
            }
            
            data = json.dumps(payload).encode('utf-8')
            req = urllib.request.Request(url, data=data)
            req.add_header('Content-Type', 'application/json')
            req.add_header('User-Agent', 'OllamaScanner/1.0')
            
            with urllib.request.urlopen(req, timeout=10) as response:
                if response.status == 200:
                    return json.loads(response.read().decode('utf-8'))
        except:
            pass
        return None
    
    def run_comprehensive_scan(self):
        """Run a comprehensive scan for Ollama instances"""
        print("🚀 Starting comprehensive Ollama scan...")
        print("=" * 50)
        
        # Scan localhost first
        self.scan_common_ports()
        
        # Scan local network
        self.scan_local_network()
        
        # Scan common local network ranges
        self.scan_port_range("192.168.1.1", "192.168.1.254")
        self.scan_port_range("192.168.0.1", "192.168.0.254")
        
        print("=" * 50)
        print(f"🎯 Found {len(self.found_instances)} Ollama instances:")
        
        for i, instance in enumerate(self.found_instances, 1):
            print(f"\n{i}. {instance['url']}")
            print(f"   Host: {instance['host']}:{instance['port']}")
            print(f"   Endpoint: {instance['endpoint']}")
            
            # Try to get models
            models = self.get_models(instance)
            if models:
                print(f"   Models: {len(models)} available")
                for model in models[:5]:  # Show first 5 models
                    print(f"     - {model.get('name', 'Unknown')}")
                if len(models) > 5:
                    print(f"     ... and {len(models) - 5} more")
            
            # Test model generation
            print("   Testing model generation...")
            test_result = self.test_model_generation(instance)
            if test_result:
                print("   ✅ Model generation working!")
            else:
                print("   ❌ Model generation failed")
        
        return self.found_instances

def main():
    scanner = SimpleOllamaScanner()
    
    print("🔍 Simple Ollama Scanner (No Dependencies)")
    print("=" * 40)
    
    if len(sys.argv) > 1:
        if sys.argv[1] == "quick":
            scanner.scan_common_ports()
        elif sys.argv[1] == "local":
            scanner.scan_local_network()
        elif sys.argv[1] == "range" and len(sys.argv) > 3:
            scanner.scan_port_range(sys.argv[2], sys.argv[3])
        else:
            print("Usage:")
            print("  python OllamaScannerSimple.py           # Full scan")
            print("  python OllamaScannerSimple.py quick     # Quick localhost scan")
            print("  python OllamaScannerSimple.py local     # Local network scan")
            print("  python OllamaScannerSimple.py range 192.168.1.1 192.168.1.100")
    else:
        scanner.run_comprehensive_scan()

if __name__ == "__main__":
    import sys
    main()
