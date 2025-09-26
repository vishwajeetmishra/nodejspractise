const fs = require('fs');

fs.readFile('txtfile.txt', 'utf-8', (err, data) => {
    if (err) {
        console.error('Error reading file:');
        console.error('Message:', err.message);
        console.error('Code:', err.code);
        console.error('Path:', err.path);
        console.error('Syscall:', err.syscall);
        return;
    }
    console.log("file data ::: ", data);
});

console.log("Reading file content.....");