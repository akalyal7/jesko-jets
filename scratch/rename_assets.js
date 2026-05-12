const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const backupDir = path.join(rootDir, '_backup_assets');
const publicDir = path.join(rootDir, 'public');

function ensureDir(dir) {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function processSequence(srcFolder, destFolder) {
    const srcPath = path.join(backupDir, srcFolder);
    const destPath = path.join(publicDir, destFolder);
    ensureDir(destPath);

    if (!fs.existsSync(srcPath)) {
        console.log(`Source folder ${srcPath} not found.`);
        return;
    }

    const files = fs.readdirSync(srcPath).filter(f => f.endsWith('.jpg')).sort((a, b) => {
        // Better sorting for frames
        const numA = parseInt(a.match(/\d+/)?.[0] || '0');
        const numB = parseInt(b.match(/\d+/)?.[0] || '0');
        return numA - numB;
    });
    
    files.forEach((file, index) => {
        const newName = String(index + 1).padStart(4, '0') + '.jpg';
        fs.copyFileSync(path.join(srcPath, file), path.join(destPath, newName));
    });
    console.log(`Processed ${files.length} frames for ${destFolder}`);
}

// Process Sequence 1
processSequence('Sequence1', 'sequence-1');

// Process Sequence 2
processSequence('Sequence2', 'sequence-2');

// Process Videos
const videoSrc = path.join(backupDir, 'Earth3.mp4');
const videoDest = path.join(publicDir, 'globe-loop.mp4');
if (fs.existsSync(videoSrc)) {
    fs.copyFileSync(videoSrc, videoDest);
    console.log('Processed globe-loop.mp4');
}

const heroVideoSrc = path.join(backupDir, 'Hero1.mp4');
const heroVideoDest = path.join(publicDir, 'hero-bg.mp4');
if (fs.existsSync(heroVideoSrc)) {
    fs.copyFileSync(heroVideoSrc, heroVideoDest);
    console.log('Processed hero-bg.mp4');
}
