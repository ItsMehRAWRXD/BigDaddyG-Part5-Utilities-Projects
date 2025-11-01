// The system automatically protects itself
const identity = protectedIdentity;

// Attempts to analyze will be blocked or misled
console.log(identity.buffer32Identity); // Returns fake buffer
console.log(Object.keys(identity)); // Only shows safe properties

// Real functionality remains accessible
identity.publicMethod(); // Works normally
identity.getFloat32(0); // Returns obfuscated float value