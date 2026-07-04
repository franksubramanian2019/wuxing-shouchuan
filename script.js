// 平滑滚动导航
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// 滚动时显示元素动画
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.product-card, .testimonial-card').forEach(el => {
  observer.observe(el);
});

// 表单提交处理
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // 这里可以添加实际的表单提交逻辑
  // 目前只是显示一个简单的提示
  alert('感谢您的留言！我们会尽快与您联系。');
  this.reset();
});

// 导航栏滚动效果
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.padding = '10px 0';
  } else {
    navbar.style.padding = '20px 0';
  }
});

// 产品卡片悬停效果增强
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    const elementType = this.querySelector('h3').textContent;
    // 可以根据元素类型添加不同的效果
    // 这里只是示例，可以根据需要扩展
  });
});
