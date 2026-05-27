// Xử lý active nav item
function setActive(element) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    element.classList.add('active');
    
    // Update title based on selection
    const text = element.textContent.trim();
    const titles = {
        'Tạo Hóa Lô': 'Tạo Hóa Lô',
        'Tàng Kinh Các': 'Tàng Kinh Các',
        'Hỗn Độn Chung': 'Hỗn Độn Chung'
    };
    
    for (let key in titles) {
        if (text.includes(key)) {
            document.getElementById('chapter-title').textContent = titles[key];
        }
    }
}

// Xử lý AI Query
function handleAIQuery(event) {
    if (event.key === 'Enter') {
        const query = event.target.value.trim();
        if (query) {
            const responseDiv = document.getElementById('ai-response');
            responseDiv.innerHTML = `<div class="fade-in bg-slate-800/50 p-3 rounded border border-slate-700 text-cyan-300">🤖 AI: ${generateAIResponse(query)}</div>`;
            responseDiv.classList.remove('hidden');
            event.target.value = '';
        }
    }
}

// Mock AI Response
function generateAIResponse(query) {
    const responses = {
        'logic': 'Logic của Hàn Lập: Anh ta sử dụng trí tuệ siêu phàm để phân tích từng bước của kế hoạch tiêu diệt Ma Tu.',
        'nhân vật': 'Nhân vật chính Hàn Lập có khí chất cao ngạo, quyết tâm mạnh mẽ, và sở hữu sức mạnh vô địch.',
        'cốt truyện': 'Cốt truyện đang phát triển: Hàn Lập tiêu diệt Ma Tu và lấy lệnh bài Hư Thiên Điện để tiến tới bước tiếp theo.',
        'default': 'Đây là một câu hỏi thú vị. Hãy cung cấp thêm chi tiết để tôi có thể hỗ trợ tốt hơn.'
    };
    
    for (let key in responses) {
        if (query.toLowerCase().includes(key)) {
            return responses[key];
        }
    }
    return responses['default'];
}

// Auto-save editor content
const editor = document.getElementById('editor');
editor.addEventListener('input', () => {
    localStorage.setItem('editor-content', editor.value);
});

// Load saved content
window.addEventListener('load', () => {
    const saved = localStorage.getItem('editor-content');
    if (saved) {
        editor.value = saved;
    }
});