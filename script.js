// 打开视频弹窗 - B站嵌入
function openVideo(bvid) {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('bilibiliFrame');
    
    if (!bvid) {
        alert('视频即将上线，敬请期待！');
        return;
    }
    
    // B站嵌入地址
    iframe.src = `https://player.bilibili.com/player.html?bvid=${bvid}&page=1&autoplay=true`;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// 关闭视频弹窗
function closeVideo() {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('bilibiliFrame');
    
    modal.style.display = 'none';
    iframe.src = ''; // 停止播放
    document.body.style.overflow = 'auto';
}

// 点击弹窗背景关闭
document.getElementById('videoModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeVideo();
    }
});

// ESC键关闭
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeVideo();
    }
});

// 滚动效果
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 卡片悬停动画
const cards = document.querySelectorAll('.work-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});
