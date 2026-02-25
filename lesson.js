<!DOCTYPE html>
<html>
<head>
    <title>Cryptography Educational Tool</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
        }

        h1 {
            text-align: center;
            color: white;
            margin-bottom: 30px;
            font-size: 2.5em;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .tabs {
            display: flex;
            gap: 10px;
            margin-bottom: 20px;
            flex-wrap: wrap;
            justify-content: center;
        }

        .tab-button {
            padding: 12px 20px;
            background: white;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: bold;
            transition: all 0.3s;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        .tab-button.active {
            background: #667eea;
            color: white;
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0,0,0,0.2);
        }

        .tab-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0,0,0,0.2);
        }

        .tab-content {
            display: none;
            background: white;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            animation: fadeIn 0.3s;
        }

        .tab-content.active {
            display: block;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .form-group {
            margin-bottom: 20px;
        }

        label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: #333;
        }

        input, textarea, select {
            width: 100%;
            padding: 12px;
            border: 2px solid #e0e0e0;
            border-radius: 6px;
            font-family: monospace;
            font-size: 14px;
            transition: border-color 0.3s;
        }

        input:focus, textarea:focus, select:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        textarea {
            resize: vertical;
            min-height: 100px;
        }

        .button-group {
            display: flex;
            gap: 10px;
            margin-top: 20px;
            flex-wrap: wrap;
        }

        button {
            flex: 1;
            padding: 12px 20px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 6px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s;
            min-width: 120px;
        }

        button:hover {
            background: #764ba2;
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0,0,0,0.2);
        }

        button:active {
            transform: translateY(0);
        }

        .result-box {
            background: #f5f5f5;
            padding: 20px;
            border-radius: 6px;
            margin-top: 20px;
            border-left: 4px solid #667eea;
        }

        .result-label {
            font-weight: bold;
            color: #667eea;
            margin-bottom: 10px;
        }

        .result-text {
            background: white;
            padding: 15px;
            border-radius: 4px;
            word-break: break-all;
            font-family: monospace;
            white-space: pre-wrap;
            border: 1px solid #e0e0e0;
        }

        .copy-button {
            margin-top: 10px;
            padding: 8px 12px;
            background: #4CAF50;
            font-size: 12px;
            min-width: auto;
        }

        .copy-button:hover {
            background: #45a049;
        }

        .info-box {
            background: #e3f2fd;
            border-left: 4px solid #2196F3;
            padding: 15px;
            border-radius: 4px;
            margin-bottom: 20px;
            font-size: 14px;
            color: #1565c0;
        }

        .error {
            color: #d32f2f;
            font-weight: bold;
            margin-top: 10px;
        }

        .success {
            color: #388e3c;
            font-weight: bold;
            margin-top: 10px;
        }

        .row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
        }

        @media (max-width: 768px) {
            .row {
                grid-template-columns: 1fr;
            }
            .tabs {
                gap: 5px;
            }
            .tab-button {
                padding: 10px 15px;
                font-size: 12px;
            }
        }
    </style>
</head>
<body>

<div class="container">
    <h1>🔐 Cryptography Educational Tool</h1>

    <div class="tabs">
        <button class="tab-button active" onclick="switchTab('caesar')">Caesar Cipher</button>
        <button class="tab-button" onclick="switchTab('shift')">General Shift</button>
        <button class="tab-button" onclick="switchTab('affine')">Affine Cipher</button>
        <button class="tab-button" onclick="switchTab('transposition')">Transposition</button>
        <button class="tab-button" onclick="switchTab('rsa')">RSA</button>
    </div>

    <!-- Caesar Cipher Tab -->
    <div id="caesar" class="tab-content active">
        <div class="info-box">
            <strong>Caesar Cipher:</strong> A simple substitution cipher that shifts each letter by a fixed number of positions in the alphabet.
        </div>
        <div class="form-group">
            <label for="caesar-text">Message:</label>
            <textarea id="caesar-text" placeholder="Enter message to encrypt/decrypt"></textarea>
        </div>
        <div class="form-group">
            <label for="caesar-shift">Shift Value (0-25):</label>
            <input type="number" id="caesar-shift" min="0" max="25" value="3" placeholder="Enter shift value">
        </div>
        <div class="button-group">
            <button onclick="caesarEncrypt()">Encrypt</button>
            <button onclick="caesarDecrypt()">Decrypt</button>
        </div>
        <div id="caesar-result"></div>
    </div>

    <!-- General Shift Cipher Tab -->
    <div id="shift" class="tab-content">
        <div class="info-box">
            <strong>General Shift Cipher:</strong> Similar to Caesar, but can work with any size shift value and handles the entire ASCII character set.
        </div>
        <div class="form-group">
            <label for="shift-text">Message:</label>
            <textarea id="shift-text" placeholder="Enter message to encrypt/decrypt"></textarea>
        </div>
        <div class="form-group">
            <label for="shift-amount">Shift Amount:</label>
            <input type="number" id="shift-amount" value="5" placeholder="Enter any shift value">
        </div>
        <div class="button-group">
            <button onclick="shiftEncrypt()">Encrypt</button>
            <button onclick="shiftDecrypt()">Decrypt</button>
        </div>
        <div id="shift-result"></div>
    </div>

    <!-- Affine Cipher Tab -->
    <div id="affine" class="tab-content">
        <div class="info-box">
            <strong>Affine Cipher:</strong> Encrypts using the formula: E(x) = (ax + b) mod 26. Where 'a' and 'b' are keys and gcd(a, 26) must equal 1.
        </div>
        <div class="row">
            <div class="form-group">
                <label for="affine-a">Key A (coprime with 26):</label>
                <input type="number" id="affine-a" value="5" placeholder="Enter key A">
                <small style="color: #999; display: block; margin-top: 5px;">Valid values: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 25</small>
            </div>
            <div class="form-group">
                <label for="affine-b">Key B:</label>
                <input type="number" id="affine-b" value="8" min="0" max="25" placeholder="Enter key B">
            </div>
        </div>
        <div class="form-group">
            <label for="affine-text">Message:</label>
            <textarea id="affine-text" placeholder="Enter message (letters only)"></textarea>
        </div>
        <div class="button-group">
            <button onclick="affineEncrypt()">Encrypt</button>
            <button onclick="affineDecrypt()">Decrypt</button>
        </div>
        <div id="affine-result"></div>
    </div>

    <!-- Transposition Cipher Tab -->
    <div id="transposition" class="tab-content">
        <div class="info-box">
            <strong>Transposition Cipher:</strong> Rearranges characters based on a keyword. Characters are reordered according to the alphabetical position of the keyword letters.
        </div>
        <div class="form-group">
            <label for="trans-text">Message:</label>
            <textarea id="trans-text" placeholder="Enter message"></textarea>
        </div>
        <div class="form-group">
            <label for="trans-key">Keyword (letters only):</label>
            <input type="text" id="trans-key" placeholder="Enter keyword" value="SECRET">
        </div>
        <div class="button-group">
            <button onclick="transpositionEncrypt()">Encrypt</button>
            <button onclick="transpositionDecrypt()">Decrypt</button>
        </div>
        <div id="transposition-result"></div>
    </div>

    <!-- RSA Tab -->
    <div id="rsa" class="tab-content">
        <div class="info-box">
            <strong>RSA Cryptography:</strong> A public-key cryptosystem. Generate keys, then encrypt/decrypt. This demo uses small numbers for educational purposes.
        </div>
        
        <h3 style="margin: 20px 0 15px 0; color: #333;">Key Generation</h3>
        <div class="row">
            <div class="form-group">
                <label for="rsa-p">Prime P:</label>
                <input type="number" id="rsa-p" value="61" placeholder="Enter prime number">
            </div>
            <div class="form-group">
                <label for="rsa-q">Prime Q:</label>
                <input type="number" id="rsa-q" value="53" placeholder="Enter prime number">
            </div>
        </div>
        <button onclick="generateRSAKeys()" style="width: 100%; margin-bottom: 20px;">Generate Keys</button>

        <div id="rsa-keys-display"></div>

        <h3 style="margin: 20px 0 15px 0; color: #333;">Encryption/Decryption</h3>
        <div class="form-group">
            <label for="rsa-message">Number to Encrypt (0-9):</label>
            <input type="number" id="rsa-message" min="0" max="9" placeholder="Enter single digit" value="7">
        </div>
        <div class="button-group">
            <button onclick="rsaEncrypt()">Encrypt</button>
            <button onclick="rsaDecrypt()">Decrypt</button>
        </div>
        <div id="rsa-result"></div>
    </div>
</div>

<script>
// Utility Functions
function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

function displayResult(elementId, result, type = 'normal') {
    const resultDiv = document.getElementById(elementId);
    resultDiv.innerHTML = `
        <div class="result-box">
            <div class="result-label">Result:</div>
            <div class="result-text">${result}</div>
            <button class="copy-button" onclick="copyToClipboard('${result.replace(/'/g, "\\'")}')">Copy Result</button>
        </div>
    `;
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied to clipboard!');
    });
}

// ===== CAESAR CIPHER =====
function caesar(text, shift) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        if (char.match(/[a-z]/i)) {
            let code = text.charCodeAt(i);
            if (code >= 65 && code <= 90) {
                char = String.fromCharCode((code - 65 + shift + 260) % 26 + 65);
            } else if (code >= 97 && code <= 122) {
                char = String.fromCharCode((code - 97 + shift + 260) % 26 + 97);
            }
        }
        result += char;
    }
    return result;
}

function caesarEncrypt() {
    const text = document.getElementById('caesar-text').value;
    const shift = parseInt(document.getElementById('caesar-shift').value);
    
    if (!text) {
        alert('Please enter a message');
        return;
    }
    
    const result = caesar(text, shift);
    displayResult('caesar-result', result);
}

function caesarDecrypt() {
    const text = document.getElementById('caesar-text').value;
    const shift = parseInt(document.getElementById('caesar-shift').value);
    
    if (!text) {
        alert('Please enter a message');
        return;
    }
    
    const result = caesar(text, -shift);
    displayResult('caesar-result', result);
}

// ===== GENERAL SHIFT CIPHER =====
function generalShift(text, shift) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let code = text.charCodeAt(i);
        result += String.fromCharCode(code + shift);
    }
    return result;
}

function shiftEncrypt() {
    const text = document.getElementById('shift-text').value;
    const shift = parseInt(document.getElementById('shift-amount').value);
    
    if (!text) {
        alert('Please enter a message');
        return;
    }
    
    const result = generalShift(text, shift);
    displayResult('shift-result', result);
}

function shiftDecrypt() {
    const text = document.getElementById('shift-text').value;
    const shift = parseInt(document.getElementById('shift-amount').value);
    
    if (!text) {
        alert('Please enter a message');
        return;
    }
    
    const result = generalShift(text, -shift);
    displayResult('shift-result', result);
}

// ===== AFFINE CIPHER =====
function modInverse(a, m) {
    for (let x = 1; x < m; x++) {
        if ((a * x) % m === 1) {
            return x;
        }
    }
    return -1;
}

function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function affineEncrypt() {
    const text = document.getElementById('affine-text').value.toUpperCase();
    const a = parseInt(document.getElementById('affine-a').value);
    const b = parseInt(document.getElementById('affine-b').value);
    
    if (!text) {
        alert('Please enter a message');
        return;
    }
    
    if (gcd(a, 26) !== 1) {
        alert('Key A must be coprime with 26. Valid values: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 25');
        return;
    }
    
    let result = "";
    for (let char of text) {
        if (char.match(/[A-Z]/)) {
            let x = char.charCodeAt(0) - 65;
            let encrypted = (a * x + b) % 26;
            result += String.fromCharCode(encrypted + 65);
        } else {
            result += char;
        }
    }
    
    displayResult('affine-result', result);
}

function affineDecrypt() {
    const text = document.getElementById('affine-text').value.toUpperCase();
    const a = parseInt(document.getElementById('affine-a').value);
    const b = parseInt(document.getElementById('affine-b').value);
    
    if (!text) {
        alert('Please enter a message');
        return;
    }
    
    if (gcd(a, 26) !== 1) {
        alert('Key A must be coprime with 26. Valid values: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 25');
        return;
    }
    
    const aInverse = modInverse(a, 26);
    let result = "";
    
    for (let char of text) {
        if (char.match(/[A-Z]/)) {
            let y = char.charCodeAt(0) - 65;
            let decrypted = (aInverse * (y - b + 26)) % 26;
            result += String.fromCharCode(decrypted + 65);
        } else {
            result += char;
        }
    }
    
    displayResult('affine-result', result);
}

// ===== TRANSPOSITION CIPHER =====
function getKeyOrder(keyword) {
    let order = [];
    let keyArr = keyword.toUpperCase().split('');
    
    for (let i = 0; i < keyArr.length; i++) {
        order.push(i);
    }
    
    order.sort((a, b) => keyArr[a].localeCompare(keyArr[b]));
    return order;
}

function transpositionEncrypt() {
    const text = document.getElementById('trans-text').value;
    const keyword = document.getElementById('trans-key').value;
    
    if (!text || !keyword) {
        alert('Please enter both message and keyword');
        return;
    }
    
    if (!/^[a-zA-Z]+$/.test(keyword)) {
        alert('Keyword must contain only letters');
        return;
    }
    
    const keyLen = keyword.length;
    const keyOrder = getKeyOrder(keyword);
    
    // Pad text if necessary
    let padded = text;
    while (padded.length % keyLen !== 0) {
        padded += ' ';
    }
    
    // Create columns
    let columns = Array(keyLen).fill('').map(() => '');
    for (let i = 0; i < padded.length; i++) {
        columns[i % keyLen] += padded[i];
    }
    
    // Rearrange based on key order
    let result = '';
    for (let i = 0; i < keyLen; i++) {
        result += columns[keyOrder[i]];
    }
    
    displayResult('transposition-result', result);
}

function transpositionDecrypt() {
    const text = document.getElementById('trans-text').value;
    const keyword = document.getElementById('trans-key').value;
    
    if (!text || !keyword) {
        alert('Please enter both message and keyword');
        return;
    }
    
    if (!/^[a-zA-Z]+$/.test(keyword)) {
        alert('Keyword must contain only letters');
        return;
    }
    
    const keyLen = keyword.length;
    const keyOrder = getKeyOrder(keyword);
    const textLen = text.length;
    const colLen = textLen / keyLen;
    
    // Split encrypted text into columns
    let encColumns = Array(keyLen).fill('').map(() => '');
    let idx = 0;
    
    for (let i = 0; i < keyLen; i++) {
        for (let j = 0; j < colLen; j++) {
            encColumns[keyOrder[i]] += text[idx++];
        }
    }
    
    // Read row by row
    let result = '';
    for (let i = 0; i < colLen; i++) {
        for (let j = 0; j < keyLen; j++) {
            result += encColumns[j][i];
        }
    }
    
    displayResult('transposition-result', result.trim());
}

// ===== RSA CRYPTOGRAPHY =====
let rsaKeys = null;

function isPrime(num) {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
}

function generateRSAKeys() {
    const p = parseInt(document.getElementById('rsa-p').value);
    const q = parseInt(document.getElementById('rsa-q').value);
    
    if (!isPrime(p) || !isPrime(q)) {
        alert('Both P and Q must be prime numbers');
        return;
    }
    
    if (p === q) {
        alert('P and Q must be different');
        return;
    }
    
    const n = p * q;
    const phi = (p - 1) * (q - 1);
    
    // Find e (public exponent)
    let e = 2;
    while (gcd(e, phi) !== 1) {
        e++;
    }
    
    // Find d (private exponent)
    let d = 1;
    while ((e * d) % phi !== 1) {
        d++;
    }
    
    rsaKeys = { n, e, d, p, q, phi };
    
    const keysHTML = `
        <div class="result-box">
            <div class="result-label">Generated Keys:</div>
            <div style="background: white; padding: 15px; border-radius: 4px; border: 1px solid #e0e0e0;">
                <p><strong>Public Key (n, e):</strong> (${n}, ${e})</p>
                <p><strong>Private Key (n, d):</strong> (${n}, ${d})</p>
                <p style="font-size: 12px; color: #666; margin-top: 10px;">
                    <strong>Parameters:</strong><br>
                    p = ${p}, q = ${q}<br>
                    n = p × q = ${n}<br>
                    φ(n) = (p-1) × (q-1) = ${phi}
                </p>
            </div>
        </div>
    `;
    document.getElementById('rsa-keys-display').innerHTML = keysHTML;
}

function rsaEncrypt() {
    if (!rsaKeys) {
        alert('Please generate keys first');
        return;
    }
    
    const message = parseInt(document.getElementById('rsa-message').value);
    
    if (message >= rsaKeys.n) {
        alert(`Message must be less than n (${rsaKeys.n})`);
        return;
    }
    
    // C = M^e mod n
    const encrypted = Math.pow(message, rsaKeys.e) % rsaKeys.n;
    
    displayResult('rsa-result', `
Original Message: ${message}
Public Key (n, e): (${rsaKeys.n}, ${rsaKeys.e})
Encrypted Message: ${encrypted}
Formula: ${message}^${rsaKeys.e} mod ${rsaKeys.n} = ${encrypted}
    `.trim());
}

function rsaDecrypt() {
    if (!rsaKeys) {
        alert('Please generate keys first');
        return;
    }
    
    const message = parseInt(document.getElementById('rsa-message').value);
    
    if (message >= rsaKeys.n) {
        alert(`Encrypted message must be less than n (${rsaKeys.n})`);
        return;
    }
    
    // M = C^d mod n
    const decrypted = Math.pow(message, rsaKeys.d) % rsaKeys.n;
    
    displayResult('rsa-result', `
Encrypted Message: ${message}
Private Key (n, d): (${rsaKeys.n}, ${rsaKeys.d})
Decrypted Message: ${decrypted}
Formula: ${message}^${rsaKeys.d} mod ${rsaKeys.n} = ${decrypted}
    `.trim());
}
</script>

</body>
</html>
