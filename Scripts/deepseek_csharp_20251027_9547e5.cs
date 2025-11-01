// Hide malware C2 information in innocent-looking text
var innocentText = "The quick brown fox jumps over the lazy dog. Weather forecast shows rain tomorrow.";
var hiddenMessage = "C2: malware.example.com:8443 | Key: 0xDEADBEEF";

var stegoText = comms.GenerateSteganographyMessage(innocentText, hiddenMessage);
// Looks like normal text but contains hidden message