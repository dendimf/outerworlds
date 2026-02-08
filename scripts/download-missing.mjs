import fs from 'fs';
import path from 'path';
import https from 'https';

// Download missing textures
const textures = [
    {
        name: 'neptune.jpg',
        url: 'https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg'
    },
    {
        name: 'saturn_ring.png',
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Saturn_Ring_Material.png/1024px-Saturn_Ring_Material.png'
    }
];

const download = (url, dest) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        const protocol = url.startsWith('https') ? https : https;
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            },
            timeout: 30000
        };

        const request = protocol.get(url, options, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302 || response.statusCode === 307 || response.statusCode === 308) {
                file.close();
                fs.unlink(dest, () => { });
                download(response.headers.location, dest).then(resolve).catch(reject);
                return;
            }

            if (response.statusCode !== 200) {
                file.close();
                fs.unlink(dest, () => { });
                reject(new Error(`HTTP ${response.statusCode}`));
                return;
            }

            let downloadedBytes = 0;
            response.on('data', (chunk) => {
                downloadedBytes += chunk.length;
            });

            response.pipe(file);

            file.on('finish', () => {
                file.close(() => {
                    console.log(`✅ Downloaded ${(downloadedBytes / 1024 / 1024).toFixed(2)} MB`);
                    resolve(true);
                });
            });
        });

        request.on('error', (err) => {
            file.close();
            fs.unlink(dest, () => { });
            reject(err);
        });

        request.on('timeout', () => {
            request.destroy();
            file.close();
            fs.unlink(dest, () => { });
            reject(new Error('Timeout'));
        });
    });
};

async function downloadMissing() {
    const texturesDir = path.join(process.cwd(), 'public', 'textures');

    console.log('🔧 Downloading missing textures...\n');

    for (const tex of textures) {
        const dest = path.join(texturesDir, tex.name);
        console.log(`📥 ${tex.name}...`);
        try {
            await download(tex.url, dest);
            console.log(`   ✅ Saved ${tex.name}\n`);
        } catch (err) {
            console.error(`   ❌ Failed: ${err.message}\n`);
        }
    }

    console.log('✨ Done!');
}

downloadMissing().catch(console.error);
