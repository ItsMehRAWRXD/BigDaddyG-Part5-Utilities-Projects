# GlyphSmith - Shader Enhancement Tool

GlyphSmith is a Node.js tool for automatically enhancing shader files with visual effects. It's designed to work with OpenGL shaders and provides automated shader modification capabilities.

## Features

- 🔥 **Automated Shader Enhancement**: Apply complex visual effects to shader files
- 📁 **Multi-format Support**: Works with `.vert`, `.frag`, `.cpp`, and `.h` files
- 🎯 **Mission-based Operations**: Execute specific visual effects based on mission descriptions
- 🔨 **Build Integration**: Automatically compiles and tests changes
- 📸 **Change Tracking**: Captures git diffs and generates patch files
- ⚡ **Performance Optimized**: Designed for 60fps with < 64 instructions

## Installation

```bash
# Ensure you have Node.js installed
node --version

# The script is self-contained, no additional dependencies required
```

## Usage

### Basic Usage

```bash
# Run with default holographic pulse mission
node glyphsmith.js

# Run with custom mission
node glyphsmith.js "add holographic pulse to tab edges, GL 3.3, 60 fps, < 64 instructions"
```

### Programmatic Usage

```javascript
const GlyphSmith = require('./glyphsmith.js');

const smith = new GlyphSmith();
const success = smith.forge("add holographic pulse to tab edges");

if (success) {
    console.log("Shader enhancement completed successfully!");
} else {
    console.log("Shader enhancement failed.");
}
```

## Supported Missions

### Holographic Pulse Effect
- **Mission**: "add holographic pulse to tab edges"
- **Features**:
  - Edge detection with smooth falloff
  - Multi-frequency pulse animation
  - Scanline effects for authentic holographic look
  - Color variation over time
  - Optimized for 60fps performance

### Shader File Structure
The tool expects shader files in the following locations:
- `./shader.frag` - Main fragment shader
- `./shader.vert` - Main vertex shader
- `./src/renderer/` - Additional shader files

## Output

The tool generates:
- **Enhanced shader files** with applied effects
- **Patch files** (`patch-{timestamp}.diff`) containing changes
- **Console output** with progress and status information
- **Performance metrics** showing execution time

## Example Output

```
🔥 MISSION: add holographic pulse to tab edges, GL 3.3, 60 fps, < 64 instructions
✅ Enhanced holographic pulse applied to shader.frag
🔨 Running npm verify...
✅ Compilation successful
⚠️  No test binary found, skipping tests
ℹ️  No changes detected
📸 Screenshot: ./capture-2024-01-15T10-30-45-123Z.png
⚡ Elapsed: 1250ms
```

## Advanced Features

### Custom Shader Effects
You can extend GlyphSmith by adding new effect methods:

```javascript
class CustomGlyphSmith extends GlyphSmith {
    addCustomEffect() {
        // Your custom shader enhancement logic
        const customShader = `#version 330 core
        // Your custom shader code here
        `;
        
        fs.writeFileSync('./shader.frag', customShader);
        return true;
    }
}
```

### Integration with Build Systems
The tool automatically detects and runs:
- `npm run verify` for Node.js projects
- Custom test binaries in `./build/test_scene`
- Git diff capture for change tracking

## Error Handling

GlyphSmith includes comprehensive error handling:
- ⚠️ **Warnings** for non-critical issues (missing files, git repo)
- ❌ **Errors** for critical failures (compilation, file write errors)
- ✅ **Success** indicators for completed operations
- 🔄 **Graceful degradation** when optional features aren't available

## Performance Considerations

- **Shader Optimization**: Effects are designed to run at 60fps
- **Instruction Count**: Kept under 64 instructions for performance
- **Memory Usage**: Minimal memory footprint
- **Build Time**: Fast compilation and testing

## Troubleshooting

### Common Issues

1. **"Not in a git repository"**
   - This is a warning, not an error
   - The tool will still work without git

2. **"No package.json found"**
   - The tool will skip npm verification
   - Shader files will still be processed

3. **"Test scene failed"**
   - Check if your test binary is working
   - The tool will continue even if tests fail

### Debug Mode

For detailed debugging, you can modify the script to include more verbose output:

```javascript
// Add this to see detailed file operations
console.log('Processing files:', Object.keys(this.shaderFiles));
```

## Contributing

To add new visual effects:

1. Create a new method in the GlyphSmith class
2. Add mission detection logic in the `forge()` method
3. Implement your shader enhancement
4. Test with various shader files
5. Update documentation

## License

MIT License - Feel free to modify and distribute.
