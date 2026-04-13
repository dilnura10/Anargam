function check() {
    const s1 = document.getElementById('s1').value.toLowerCase().split('').sort().join('');
    const s2 = document.getElementById('s2').value.toLowerCase().split('').sort().join('');
    document.getElementById('result').textContent = s1 === s2 && s1 ? '✅ Anagram!' : '❌ Anagram emas';
}