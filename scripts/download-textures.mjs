import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';

// High-quality, CORS-friendly texture sources
const textures = [
    {
        name: 'mercury.jpg',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/4/4a/Mercury_in_true_color.jpg',
            'https://upload.wikimedia.org/wikipedia/commons/d/d4/Mercury_in_color_-_Prockter07_centered.jpg'
        ]
    },
    {
        name: 'venus.jpg',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg',
            'https://upload.wikimedia.org/wikipedia/commons/0/08/Venus_from_Mariner_10.jpg'
        ]
    },
    {
        name: 'earth.jpg',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/c/cb/The_Blue_Marble_%28remastered%29.jpg',
            'https://eoimages.gsfc.nasa.gov/images/imagerecords/57000/57723/globe_east_2048.jpg'
        ]
    },
    {
        name: 'mars.jpg',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg',
            'https://upload.wikimedia.org/wikipedia/commons/0/0c/Mars_-_August_26_2003.jpg'
        ]
    },
    {
        name: 'jupiter.jpg',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg',
            'https://upload.wikimedia.org/wikipedia/commons/2/2b/Jupiter_and_its_shrunken_Great_Red_Spot.jpg'
        ]
    },
    {
        name: 'saturn.jpg',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg',
            'https://upload.wikimedia.org/wikipedia/commons/c/c0/Saturn-27-03-04.jpg'
        ]
    },
    {
        name: 'saturn_ring.png',
        urls: [
            'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/saturn_ring_alpha.png',
            'https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg'
        ]
    },
    {
        name: 'uranus.jpg',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg',
            'https://upload.wikimedia.org/wikipedia/commons/c/c9/Uranus_as_seen_by_NASA%27s_Voyager_2_%28remastered%29_-_JPEG_converted.jpg'
        ]
    },
    {
        name: 'neptune.jpg',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/6/63/Neptune_-_Voyager_2_%2829347980845%29_flattened_crop.jpg',
            'https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg'
        ]
    }
];

const download = (url, dest) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        const protocol = url.startsWith('https') ? https : http;
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            },
            timeout: 30000
        };

        const request = protocol.get(url, options, (response) => {
            // Handle redirects
            if (response.statusCode === 301 || response.statusCode === 302 || response.statusCode === 307 || response.statusCode === 308) {
                file.close();
                fs.unlink(dest, () => { });
                download(response.headers.location, dest).then(resolve).catch(reject);
                return;
            }

            if (response.statusCode !== 200) {
                file.close();
                fs.unlink(dest, () => { });
                reject(new Error(`HTTP ${response.statusCode}: ${response.statusMessage}`));
                return;
            }

            let downloadedBytes = 0;
            response.on('data', (chunk) => {
                downloadedBytes += chunk.length;
            });

            response.pipe(file);

            file.on('finish', () => {
                file.close(() => {
                    if (downloadedBytes < 1000) {
                        fs.unlink(dest, () => { });
                        reject(new Error(`File too small (${downloadedBytes} bytes), likely failed`));
                    } else {
                        console.log(`  Downloaded ${(downloadedBytes / 1024 / 1024).toFixed(2)} MB`);
                        resolve(true);
                    }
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
            reject(new Error('Request timeout'));
        });
    });
};

async function downloadAll() {
    // Ensure textures directory exists
    const texturesDir = path.join(process.cwd(), 'public', 'textures');
    if (!fs.existsSync(texturesDir)) {
        fs.mkdirSync(texturesDir, { recursive: true });
        console.log('Created textures directory');
    }

    console.log('🚀 Starting texture downloads...\n');

    let successCount = 0;
    let failCount = 0;

    for (const tex of textures) {
        const dest = path.join(texturesDir, tex.name);
        let success = false;

        console.log(`📥 Downloading ${tex.name}...`);

        for (let i = 0; i < tex.urls.length; i++) {
            const url = tex.urls[i];
            try {
                console.log(`  Trying source ${i + 1}/${tex.urls.length}: ${url.substring(0, 60)}...`);
                await download(url, dest);
                console.log(`  ✅ Successfully saved ${tex.name}\n`);
                success = true;
                successCount++;
                break;
            } catch (err) {
                console.error(`  ❌ Failed: ${err.message}`);
                if (i === tex.urls.length - 1) {
                    console.log(`  ⚠️  All sources failed for ${tex.name}\n`);
                }
            }
        }

        if (!success) {
            failCount++;
        }

        // Small delay between downloads to be respectful
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log('\n' + '='.repeat(50));
    console.log(`✨ Download complete!`);
    console.log(`   Success: ${successCount}/${textures.length}`);
    console.log(`   Failed: ${failCount}/${textures.length}`);
    console.log('='.repeat(50));
}

downloadAll().catch(console.error);
