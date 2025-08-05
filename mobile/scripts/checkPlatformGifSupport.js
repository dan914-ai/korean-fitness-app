// Check React Native GIF support requirements
console.log('React Native GIF Support Requirements:\n');

console.log('For Android:');
console.log('1. GIF support requires adding to android/app/build.gradle:');
console.log('   dependencies {');
console.log('     implementation "com.facebook.fresco:fresco:2.5.0"');
console.log('     implementation "com.facebook.fresco:animated-gif:2.5.0"');
console.log('   }');
console.log('');
console.log('2. Or for Expo, GIFs should work out of the box');
console.log('');
console.log('For iOS:');
console.log('- GIFs are supported by default');
console.log('');
console.log('Alternative solutions:');
console.log('1. Use static images (PNG/JPG) instead of GIFs');
console.log('2. Use react-native-fast-image for better performance');
console.log('3. Extract first frame of GIF as thumbnail');