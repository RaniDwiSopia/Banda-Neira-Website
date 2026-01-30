// Tombol kembali ke atas
window.onscroll = function () {
    const btn = document.getElementById("backToTop");
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Transisi smooth antar halaman
window.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('loaded');
});

document.querySelectorAll('a[href]').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        const isExternal = href.startsWith('http') || href.startsWith('#') || href.startsWith('mailto:');

        if (!isExternal && this.target !== '_blank') {
            e.preventDefault();
            document.body.classList.remove('loaded');
            setTimeout(() => {
                window.location.href = href;
            }, 300); // Sesuai dengan durasi transisi CSS
        }
    });
});
