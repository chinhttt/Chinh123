// ================= MOCK ARTICLE DATABASE =================
const ARTICLE_DB = [
    {
        id: 1,
        title: "Cách chọn thức ăn cho mèo con đúng cách",
        category: "Dinh dưỡng",
        readtime: "3 phút đọc",
        date: "15 Tháng 5, 2024",
        author: "Minh Anh",
        authorRole: "Tác giả chuyên môn",
        authorAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgH6lY3vBddqJWOI74B9utlr4-CUGLxha3-82bVf_RIuDCax0tnjLJQromr9v-hmGTAb9txG6hzcgqBn3PbRgiNN5Vteo1oOGZ6mTYTXaM3jTHvurQfj3913Gwq2jho96TgOnVoab_4EAeIWuokaeHWWmUVZA9AqIl7EwTNaS1UBwCKEeNIV1IODra7RSY6y1bXsIkiLJanuvsQDTIc6jvWc70z_WBchwJmDc0CHMqlBSxx4ryCM-vdlwh2xq-OVxGFkkHDPGKu8sz",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeuM46LtXfT1_MfoR12anKso0jqaXAblGiquTjSjl60OkxzK7jCiuOSMjpAoqouJ6gPHAZAcS_gnTvwj5rN_IvxsaUAheEBzqPwvIDpd_JUCDNB4AIcH0l3apOZaFnuC58jhosrtgWrNKMMXMDMSSVIEkxDYiXVAr_vkz5zb0RFvNmdZAvCTCkrRkCqN-ziwH4AQ5dVYKpaXFJBIUp9xCkrM3326Hz3mzx4Enz79Ln_SfwoGcy4r9YiXVoasFSwN2weEZ5xWDToANq",
        description: "Chọn thức ăn cho mèo con dưới 12 tháng tuổi đòi hỏi hiểu rõ nhu cầu dinh dưỡng đặc thù của hệ xương, cơ bắp và tiêu hóa.",
        content: `
            <p>Chọn thức ăn cho mèo con không chỉ đơn giản là mua một bao hạt bất kỳ tại cửa hàng. Giai đoạn dưới 12 tháng tuổi là thời điểm vàng để phát triển hệ xương, cơ bắp và trí não cho người bạn nhỏ của bạn.</p>
            
            <h2 class="text-headline-md font-bold text-primary dark:text-inverse-primary mt-6 mb-3">Tại sao mèo con cần chế độ ăn riêng?</h2>
            <p>Khác với mèo trưởng thành, mèo con có nhu cầu năng lượng cao gấp 2-3 lần tính theo trọng lượng cơ thể. Dạ dày của chúng còn khá nhỏ, đòi hỏi thức ăn phải giàu dinh dưỡng nhưng vẫn dễ tiêu hóa.</p>
            
            <div class="bg-surface-container dark:bg-[#2d2f31] p-6 rounded-2xl border-l-4 border-primary dark:border-inverse-primary my-6 italic">
                <p class="font-body-md text-on-surface-variant dark:text-outline-variant mb-0">"Quy tắc vàng: Luôn đảm bảo Protein là thành phần đầu tiên ghi trên nhãn bao bì thức ăn. Mèo là động vật ăn thịt bắt buộc và đòi hỏi lượng protein chất lượng từ động vật."</p>
            </div>
            
            <h2 class="text-headline-md font-bold text-primary dark:text-inverse-primary mt-6 mb-3">Các tiêu chí lựa chọn hạt và pate</h2>
            <ul class="list-disc pl-6 space-y-2">
                <li><strong>Hàm lượng Protein:</strong> Nên đạt tối thiểu từ 30% - 45% từ đạm động vật sạch.</li>
                <li><strong>DHA & Taurine:</strong> Hỗ trợ phát triển tối đa thị giác và trí thông minh, cải thiện trí nhớ.</li>
                <li><strong>Canxi và Phốt pho:</strong> Tỷ lệ cân bằng vàng để giúp phát triển khung xương vững chắc, thẳng thắn.</li>
                <li><strong>Kích thước hạt:</strong> Hạt nhỏ, xốp, dễ nhai để không gây áp lực hoặc làm gãy răng sữa của bé mèo.</li>
            </ul>
            
            <h3 class="text-headline-sm font-bold text-on-background mt-4 mb-2">Nên chọn thức ăn khô hay thức ăn ướt?</h3>
            <p>Tốt nhất là sự kết hợp cân đối của cả hai. Thức ăn khô giúp làm sạch mảng bám răng hiệu quả, trong khi thức ăn ướt (pate) cung cấp lượng nước tự nhiên dồi dào, ngăn ngừa nguy cơ sỏi thận và đường tiết niệu sau này ở mèo cưng.</p>
        `
    },
    {
        id: 2,
        title: "5 mẹo giúp mèo uống nhiều nước hơn mỗi ngày",
        category: "Chăm sóc",
        readtime: "2 phút đọc",
        date: "12 Tháng 5, 2024",
        author: "Bác sĩ Ngọc Lan",
        authorRole: "Bác sĩ thú y",
        authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnWPgH64rwTNt0rbnPD5KTSwhIHljlUN0a4FN1iO6e-i09p-xPASaepXmXzQDHc-4-mDcpNoAn8VyhGLPP8nQI2i6t2aEHBUnLNL4TXW5l4bqkhqrnqnkPImwi57r9X83UJ57MZKRfYZ1rVCFRgQ6UmChTpqlkxofz2mXTGwMJIDCUVtuJlxSFBEJBV4ACQLCGz_-ahdG5PO11oX8ZT-XJPAQVuKEiIEZwJWSJzgCXmOUbwFmWvWMstLeJPcKgB6pEFYFPE35oKScu",
        description: "Mèo thường lười uống nước, dẫn đến nguy cơ cao mắc bệnh sỏi thận và đường tiết niệu. Hãy áp dụng ngay các mẹo sau để bảo vệ sức khỏe bé yêu.",
        content: `
            <p>Trong tự nhiên, tổ tiên của loài mèo hấp thụ nước chủ yếu thông qua con mồi. Do đó, mèo nhà ngày nay có xu hướng rất ít uống nước trực tiếp từ bát, điều này gây nên nguy cơ bị các bệnh nghiêm trọng về thận và đường tiết niệu.</p>
            
            <h2 class="text-headline-md font-bold text-primary dark:text-inverse-primary mt-6 mb-3">1. Sử dụng đài phun nước tự động</h2>
            <p>Mèo cực kỳ bị thu hút bởi nước chuyển động. Một chiếc đài phun nước tuần hoàn không chỉ giữ nguồn nước luôn mát lạnh, giàu oxy mà còn kích thích sự tò mò của mèo, thúc đẩy chúng uống nước nhiều hơn.</p>
            
            <h2 class="text-headline-md font-bold text-primary dark:text-inverse-primary mt-6 mb-3">2. Đặt bát nước xa bát thức ăn</h2>
            <p>Theo bản năng hoang dã, mèo sẽ không uống nước gần khu vực ăn uống hoặc đi vệ sinh vì lo sợ nguồn nước bị nhiễm khuẩn. Hãy thử di chuyển bát nước ra xa khu vực ăn ít nhất 1-2 mét và quan sát phản ứng của bé.</p>
            
            <div class="bg-surface-container dark:bg-[#2d2f31] p-6 rounded-2xl border-l-4 border-secondary my-6 italic">
                <p class="font-body-md text-on-surface-variant dark:text-outline-variant mb-0">"Mẹo nhỏ: Hãy đặt nhiều bát nước sạch ở các góc phòng khác nhau trong nhà. Mèo sẽ uống nước mỗi khi chúng vô tình đi ngang qua!"</p>
            </div>

            <h2 class="text-headline-md font-bold text-primary dark:text-inverse-primary mt-6 mb-3">3. Thay nước thường xuyên</h2>
            <p>Khứu giác của mèo nhạy bén hơn con người gấp nhiều lần. Nước để lâu quá 24h sẽ tích tụ bụi bẩn và mất đi mùi vị tươi mới. Bạn nên vệ sinh bát nước và thay nước mới ít nhất 2 lần/ngày.</p>
            
            <h2 class="text-headline-md font-bold text-primary dark:text-inverse-primary mt-6 mb-3">4. Bổ sung Pate vào thực đơn</h2>
            <p>Pate chứa tới 75-80% lượng nước tự nhiên. Đây là cách trực tiếp và hiệu quả nhất để cung cấp nước nếu mèo của bạn nhất quyết không chịu uống thêm nước trực tiếp.</p>
        `
    },
    {
        id: 3,
        title: "Dấu hiệu nhận biết mèo bị dị ứng thức ăn",
        category: "Sức khỏe",
        readtime: "4 phút đọc",
        date: "10 Tháng 5, 2024",
        author: "Thế Vinh",
        authorRole: "Chuyên gia dinh dưỡng thú cưng",
        authorAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwM-W-1RmjRH_kVdnjPMzEaMxtjuxjqv7Oa2H5vZXmUMJOPWqLAuKfd5_xDEBV5DDEu_3a4avPtLUbik0awN57ylrp10mFgpsCd1jyAg2rsK7-AbvahEqe2nrO4ECqxsqcKNl8LFD_3TGP4V8Ozf7zGD5RYTirqV4-YsChACrekBk2TuXU_6sI6W63MpC0BvKIk5DyIyddm2-4U5m6kX9RY5CY8QbJw_k0JStXVbUZwbiHkSC9fkMLS1QL--ARfhFhGudmh-iGDTwA",
        description: "Dị ứng thức ăn ở mèo biểu hiện qua da hoặc hệ tiêu hóa. Việc nhận biết sớm sẽ giúp bạn điều chỉnh chế độ ăn kịp thời.",
        content: `
            <p>Dị ứng thức ăn chiếm khoảng 10% trong số tất cả các loại dị ứng được ghi nhận ở mèo. Điều đáng ngạc nhiên là mèo có thể dị ứng với những loại thức ăn mà chúng đã ăn trong nhiều năm mà không có vấn đề gì trước đó.</p>
            
            <h2 class="text-headline-md font-bold text-primary dark:text-inverse-primary mt-6 mb-3">Những triệu chứng phổ biến nhất</h2>
            <p>Mèo bị dị ứng thức ăn thường biểu hiện qua hai hệ cơ quan chính:</p>
            <ul class="list-disc pl-6 space-y-2">
                <li><strong>Kích ứng da cực độ:</strong> Ngứa ngáy liên tục, cắn và liếm lông quá mức dẫn đến rụng lông mảng lớn (đặc biệt là vùng đầu, cổ và tai).</li>
                <li><strong>Rối loạn tiêu hóa:</strong> Nôn mửa thường xuyên sau khi ăn, tiêu chảy mãn tính hoặc đầy hơi khó chịu.</li>
                <li><strong>Sưng tấy đỏ:</strong> Xuất hiện các mụn nước nhỏ hoặc viêm loét da do cào xước.</li>
            </ul>
            
            <h2 class="text-headline-md font-bold text-primary dark:text-inverse-primary mt-6 mb-3">Những nguồn gây dị ứng phổ biến</h2>
            <p>Nghiên cứu cho thấy protein trong thực phẩm là thủ phạm chính, tiêu biểu gồm có:</p>
            <ul class="list-decimal pl-6 space-y-2">
                <li>Thịt bò</li>
                <li>Sữa và các chế phẩm từ sữa</li>
                <li>Thịt cá</li>
                <li>Thịt gà (ít phổ biến hơn bò nhưng vẫn có)</li>
                <li>Ngô, lúa mì hoặc đậu nành (trong các loại hạt kém chất lượng)</li>
            </ul>

            <div class="bg-red-50 dark:bg-red-950/20 p-6 rounded-2xl border-l-4 border-error my-6">
                <p class="font-body-md text-error dark:text-error-container mb-0 font-semibold">"Lưu ý quan trọng: Dị ứng thức ăn khác với Không dung nạp thức ăn. Không dung nạp (ví dụ như bất dung nạp Lactose trong sữa) chỉ gây tiêu chảy tạm thời, trong khi dị ứng là phản ứng tự miễn của hệ thống miễn dịch."</p>
            </div>

            <h2 class="text-headline-md font-bold text-primary dark:text-inverse-primary mt-6 mb-3">Cách xử lý khoa học: Chế độ ăn loại trừ</h2>
            <p>Để tìm ra nguồn dị ứng, bác sĩ thú y sẽ hướng dẫn bạn cho mèo thực hiện chế độ ăn loại trừ trong 8-12 tuần. Trong thời gian này, mèo chỉ được ăn nguồn protein hoàn toàn mới (ví dụ thịt cừu, thịt thỏ, hoặc đạm thủy phân) và hoàn toàn không cho ăn bánh thưởng hay thức ăn thừa khác.</p>
        `
    },
    {
        id: 4,
        title: "Lịch tiêm phòng đầy đủ giúp bảo vệ chó mèo toàn diện",
        category: "Sức khỏe",
        readtime: "5 phút đọc",
        date: "08 Tháng 5, 2024",
        author: "Bác sĩ Khánh Linh",
        authorRole: "Bác sĩ thú y nội trú",
        authorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
        image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=800",
        description: "Tiêm phòng vaccine là biện pháp hiệu quả nhất để phòng tránh các bệnh truyền nhiễm nguy hiểm gây tử vong ở chó mèo. Hãy xem ngay lịch tiêm chi tiết.",
        content: `
            <p>Vaccine kích thích hệ thống miễn dịch của thú cưng nhận biết và sẵn sàng chống lại các tác nhân gây bệnh truyền nhiễm nguy hiểm. Bỏ qua lịch tiêm vaccine là một trong những nguyên nhân hàng đầu khiến chó mèo con bị tử vong do các virus nguy hiểm như Parvo, Giảm bạch cầu hay Dại.</p>
            
            <h2 class="text-headline-md font-bold text-primary dark:text-inverse-primary mt-6 mb-3">Lịch tiêm chủng chuẩn y khoa cho Mèo</h2>
            <p>Thông thường, mèo con bắt đầu tiêm mũi đầu tiên lúc 6-8 tuần tuổi với vaccine 4-trong-1 (FVRCP):</p>
            <table class="min-w-full divide-y divide-outline-variant/30 my-4 text-body-md">
                <thead>
                    <tr class="bg-surface-container text-on-surface font-bold">
                        <th class="px-4 py-2 text-left">Độ tuổi của mèo</th>
                        <th class="px-4 py-2 text-left">Loại Mũi Tiêm</th>
                        <th class="px-4 py-2 text-left">Mục đích phòng ngừa</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-outline-variant/20">
                    <tr>
                        <td class="px-4 py-2 font-semibold">6 - 8 tuần tuổi</td>
                        <td class="px-4 py-2">Mũi 1 (FVRCP)</td>
                        <td class="px-4 py-2">Giảm bạch cầu, Viêm mũi - khí quản, Calicivirus</td>
                    </tr>
                    <tr>
                        <td class="px-4 py-2 font-semibold">10 - 12 tuần tuổi</td>
                        <td class="px-4 py-2">Mũi 2 (FVRCP)</td>
                        <td class="px-4 py-2">Nhắc lại để củng cố hệ miễn dịch</td>
                    </tr>
                    <tr>
                        <td class="px-4 py-2 font-semibold">14 - 16 tuần tuổi</td>
                        <td class="px-4 py-2">Mũi 3 (FVRCP) + Tiêm Dại</td>
                        <td class="px-4 py-2">Hoàn tất mũi cơ bản + Phòng virus Dại lây sang người</td>
                    </tr>
                    <tr>
                        <td class="px-4 py-2 font-semibold">Hàng năm (Nhắc lại)</td>
                        <td class="px-4 py-2">1 mũi FVRCP + 1 mũi Dại</td>
                        <td class="px-4 py-2">Duy trì kháng thể bảo vệ suốt đời</td>
                    </tr>
                </tbody>
            </table>

            <h2 class="text-headline-md font-bold text-primary dark:text-inverse-primary mt-6 mb-3">Những điều cần lưu ý khi đưa pet đi tiêm phòng</h2>
            <ul class="list-disc pl-6 space-y-2">
                <li><strong>Chỉ tiêm khi Pet khỏe mạnh:</strong> Tuyệt đối không tiêm khi bé đang có biểu hiện sốt, ho, bỏ ăn, tiêu chảy hoặc đang mang thai.</li>
                <li><strong>Theo dõi sau tiêm 30 phút tại viện:</strong> Để phòng ngừa phản ứng sốc phản vệ khẩn cấp (sưng mắt, khó thở, nôn).</li>
                <li><strong>Kiêng tắm rửa ít nhất 5 - 7 ngày:</strong> Hãy để cơ thể bé có thời gian tạo kháng thể, tránh bị cảm lạnh làm suy giảm miễn dịch tạm thời.</li>
            </ul>
        `
    }
];

// ================= APPLICATION STATE =================
let currentCategory = "Tất cả";
let bookmarkedIds = JSON.parse(localStorage.getItem('stitch_bookmarks') || '[]');

// ================= DYNAMIC TOAST NOTIFICATION SYSTEM =================
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    
    let bgClass = "bg-white dark:bg-[#1a1c1e] text-on-surface dark:text-[#eae1da] border-l-4 border-primary";
    let icon = "check_circle";
    let iconColor = "text-primary dark:text-inverse-primary";

    if (type === 'success') {
        bgClass = "bg-white dark:bg-[#1a1c1e] text-on-surface dark:text-[#eae1da] border-l-4 border-secondary";
        icon = "check_circle";
        iconColor = "text-secondary";
    } else if (type === 'info') {
        bgClass = "bg-white dark:bg-[#1a1c1e] text-on-surface dark:text-[#eae1da] border-l-4 border-[#f28c38]";
        icon = "info";
        iconColor = "text-[#f28c38]";
    } else if (type === 'error') {
        bgClass = "bg-white dark:bg-[#1a1c1e] text-on-surface dark:text-[#eae1da] border-l-4 border-error";
        icon = "error";
        iconColor = "text-error";
    }

    toast.className = `toast ${bgClass} p-4 rounded-xl shadow-xl flex items-center gap-3 border border-outline-variant/30 pointer-events-auto`;
    toast.innerHTML = `
        <span class="material-symbols-outlined ${iconColor}">${icon}</span>
        <span class="font-semibold text-body-sm">${message}</span>
    `;

    container.appendChild(toast);
    
    // Auto remove after animation complete (3 seconds total)
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ================= CONFETTI CELEBRATION EFFECT =================
function runConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;

    const particles = [];
    const colors = ['#f28c38', '#944a00', '#c5f183', '#456805', '#aaa59d'];

    for (let i = 0; i < 80; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: canvas.height + Math.random() * 20,
            size: Math.random() * 6 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: -Math.random() * 5 - 5,
            speedX: Math.random() * 4 - 2,
            rotation: Math.random() * 360,
            rotSpeed: Math.random() * 4 - 2,
            opacity: 1
        });
    }

    function animate() {
        let active = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(p => {
            if (p.opacity > 0) {
                active = true;
                p.y += p.speedY;
                p.x += p.speedX;
                p.speedY += 0.15; // gravity
                p.rotation += p.rotSpeed;
                p.opacity -= 0.015;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.globalAlpha = p.opacity;
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                ctx.restore();
            }
        });

        if (active) {
            requestAnimationFrame(animate);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    animate();
}

// ================= RENDERING TEMPLATES =================
function updateCategoryCounts() {
    const counts = { "Dinh dưỡng": 0, "Chăm sóc": 0, "Sức khỏe": 0 };
    ARTICLE_DB.forEach(art => {
        if (counts[art.category] !== undefined) {
            counts[art.category]++;
        }
    });

    document.getElementById('count-dinh-duong').textContent = `(${counts["Dinh dưỡng"]})`;
    document.getElementById('count-cham-soc').textContent = `(${counts["Chăm sóc"]})`;
    document.getElementById('count-suc-khoe').textContent = `(${counts["Sức khỏe"]})`;
}

function renderArticlesGrid() {
    const grid = document.getElementById('articles-grid');
    grid.innerHTML = "";

    const filtered = ARTICLE_DB.filter(art => currentCategory === "Tất cả" || art.category === currentCategory);
    document.getElementById('grid-item-count').textContent = `${filtered.length} bài viết`;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-12 text-outline">
                <span class="material-symbols-outlined text-[48px] mb-2">info</span>
                <p class="text-body-md">Không tìm thấy bài viết nào trong chủ đề này.</p>
            </div>
        `;
        return;
    }

    filtered.forEach(art => {
        const isBookmarked = bookmarkedIds.includes(art.id);
        const card = document.createElement('div');
        card.className = "bg-surface-container-lowest dark:bg-[#1a1c1e] rounded-2xl overflow-hidden ambient-glow border border-outline-variant/30 hover:scale-[1.01] hover:shadow-md transition-all duration-300 flex flex-col justify-between group cursor-pointer relative";
        
        card.innerHTML = `
            <div onclick="window.location.hash='#article/${art.id}'">
                <div class="aspect-video overflow-hidden zoom-img-container relative">
                    <img class="w-full h-full object-cover" src="${art.image}" alt="${art.title}">
                    <div class="absolute top-3 left-3 bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-full text-label-sm font-bold">
                        ${art.category}
                    </div>
                </div>
                <div class="p-5 space-y-3">
                    <h4 class="font-headline-sm text-headline-sm text-on-surface dark:text-[#f4f0ef] font-bold leading-snug group-hover:text-primary dark:group-hover:text-inverse-primary transition-colors line-clamp-2">
                        ${art.title}
                    </h4>
                    <p class="text-on-surface-variant dark:text-outline-variant text-body-sm line-clamp-2">
                        ${art.description}
                    </p>
                </div>
            </div>
            
            <div class="p-5 border-t border-outline-variant/20 flex items-center justify-between mt-auto">
                <span class="text-outline text-label-sm flex items-center gap-1">
                    <span class="material-symbols-outlined text-[16px]">schedule</span> ${art.readtime}
                </span>
                <button class="bookmark-toggle-btn material-symbols-outlined text-[22px] p-2 hover:bg-surface-container dark:hover:bg-[#2d2f31] rounded-full text-primary active:scale-95 transition-all" data-id="${art.id}">
                    ${isBookmarked ? 'bookmark' : 'bookmark_border'}
                </button>
            </div>
        `;
        
        // Set bookmarked state explicitly
        const btn = card.querySelector('.bookmark-toggle-btn');
        if (isBookmarked) btn.classList.add('filled');

        // Attach bookmark handler
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBookmark(art.id);
        });

        grid.appendChild(card);
    });
}

function renderHeroFeatured() {
    const container = document.getElementById('featured-hero-container');
    const featured = ARTICLE_DB[0]; // Article #1 is always featured
    if (!featured) return;

    const isBookmarked = bookmarkedIds.includes(featured.id);

    container.innerHTML = `
        <div class="bg-surface-container-lowest dark:bg-[#1a1c1e] rounded-3xl overflow-hidden border border-outline-variant/30 flex flex-col lg:flex-row shadow-sm hover:shadow-md transition-all duration-300">
            <div class="lg:w-1/2 overflow-hidden zoom-img-container aspect-video lg:aspect-auto min-h-[300px] relative cursor-pointer" onclick="window.location.hash='#article/${featured.id}'">
                <img class="w-full h-full object-cover" src="${featured.image}" alt="${featured.title}">
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent lg:hidden"></div>
                <div class="absolute bottom-4 left-4 bg-primary text-on-primary px-3 py-1 rounded-full text-label-sm font-bold lg:hidden">
                    Bài viết nổi bật
                </div>
            </div>
            <div class="lg:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-between space-y-6">
                <div class="space-y-4">
                    <div class="hidden lg:flex items-center gap-3">
                        <span class="px-3 py-1 bg-primary text-on-primary rounded-full text-label-sm font-bold">Nổi bật</span>
                        <span class="px-3 py-1 bg-secondary-container dark:bg-secondary-container/20 text-on-secondary-container dark:text-[#c5f183] rounded-full text-label-sm font-bold">${featured.category}</span>
                    </div>
                    <h2 onclick="window.location.hash='#article/${featured.id}'" class="text-display-lg font-display-lg font-extrabold text-on-surface dark:text-[#f4f0ef] tracking-tight leading-tight hover:text-primary dark:hover:text-inverse-primary cursor-pointer transition-colors line-clamp-3">
                        ${featured.title}
                    </h2>
                    <p class="text-body-md text-on-surface-variant dark:text-outline-variant line-clamp-3">
                        ${featured.description}
                    </p>
                </div>
                <div class="flex items-center justify-between border-t border-outline-variant/20 pt-5">
                    <div class="flex items-center gap-2">
                        <div class="w-9 h-9 rounded-full bg-primary-container overflow-hidden">
                            <img src="${featured.authorAvatar}" class="w-full h-full object-cover" alt="${featured.author}">
                        </div>
                        <div class="text-left">
                            <p class="text-label-sm font-bold text-on-surface dark:text-[#eae1da]">${featured.author}</p>
                            <p class="text-[11px] text-outline">${featured.date} • ${featured.readtime}</p>
                        </div>
                    </div>
                    <button id="hero-bookmark-btn" class="material-symbols-outlined text-[24px] p-2 hover:bg-surface-container dark:hover:bg-[#2d2f31] rounded-full text-primary active:scale-95 transition-all ${isBookmarked ? 'filled' : ''}">
                        ${isBookmarked ? 'bookmark' : 'bookmark_border'}
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('hero-bookmark-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleBookmark(featured.id);
    });
}

function renderBookmarksPage() {
    const grid = document.getElementById('bookmarks-grid');
    const emptyState = document.getElementById('bookmarks-empty-state');
    grid.innerHTML = "";

    if (bookmarkedIds.length === 0) {
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    grid.classList.remove('hidden');
    emptyState.classList.add('hidden');

    const bookmarkedArticles = ARTICLE_DB.filter(art => bookmarkedIds.includes(art.id));

    bookmarkedArticles.forEach(art => {
        const card = document.createElement('div');
        card.className = "bg-surface-container-lowest dark:bg-[#1a1c1e] rounded-2xl overflow-hidden ambient-glow border border-outline-variant/30 hover:scale-[1.01] hover:shadow-md transition-all duration-300 flex flex-col justify-between group cursor-pointer relative";
        
        card.innerHTML = `
            <div onclick="window.location.hash='#article/${art.id}'">
                <div class="aspect-video overflow-hidden zoom-img-container relative">
                    <img class="w-full h-full object-cover" src="${art.image}" alt="${art.title}">
                    <div class="absolute top-3 left-3 bg-black/40 backdrop-blur-md text-white px-3 py-1 rounded-full text-label-sm font-bold">
                        ${art.category}
                    </div>
                </div>
                <div class="p-5 space-y-3">
                    <h4 class="font-headline-sm text-headline-sm text-on-surface dark:text-[#f4f0ef] font-bold leading-snug group-hover:text-primary dark:group-hover:text-inverse-primary transition-colors line-clamp-2">
                        ${art.title}
                    </h4>
                    <p class="text-on-surface-variant dark:text-outline-variant text-body-sm line-clamp-2">
                        ${art.description}
                    </p>
                </div>
            </div>
            
            <div class="p-5 border-t border-outline-variant/20 flex items-center justify-between mt-auto">
                <span class="text-outline text-label-sm flex items-center gap-1">
                    <span class="material-symbols-outlined text-[16px]">schedule</span> ${art.readtime}
                </span>
                <button class="bookmark-toggle-btn material-symbols-outlined text-[22px] p-2 hover:bg-surface-container dark:hover:bg-[#2d2f31] rounded-full text-primary filled active:scale-95 transition-all" data-id="${art.id}">
                    bookmark
                </button>
            </div>
        `;

        card.querySelector('.bookmark-toggle-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBookmark(art.id);
            renderBookmarksPage(); // re-render immediate
        });

        grid.appendChild(card);
    });
}

// ================= BOOKMARK ACTIONS =================
function toggleBookmark(id) {
    id = parseInt(id);
    const index = bookmarkedIds.indexOf(id);
    let action = "add";

    if (index > -1) {
        bookmarkedIds.splice(index, 1);
        action = "remove";
        showToast("Đã xóa khỏi mục yêu thích!", "info");
    } else {
        bookmarkedIds.push(id);
        showToast("Đã thêm vào mục yêu thích thành công!", "success");
    }

    localStorage.setItem('stitch_bookmarks', JSON.stringify(bookmarkedIds));
    
    // Sync with current views
    renderHeroFeatured();
    renderArticlesGrid();
    
    // Update single page details bookmark button if matches active article
    const detailsBtn = document.getElementById('detail-bookmark-btn');
    if (detailsBtn && window.location.hash.startsWith('#article/')) {
        const currentArticleId = parseInt(window.location.hash.split('/')[1]);
        if (currentArticleId === id) {
            const icon = detailsBtn.querySelector('.material-symbols-outlined');
            if (action === "add") {
                icon.textContent = "bookmark";
                icon.classList.add('filled');
            } else {
                icon.textContent = "bookmark_border";
                icon.classList.remove('filled');
            }
        }
    }
}

// ================= ADVANCED LIVE SEARCH LOGIC =================
const searchInput = document.getElementById('search-modal-input');
const searchResults = document.getElementById('search-results');

function highlightMatch(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark class="search-match-hl">$1</mark>');
}

function triggerSearchQuery(query) {
    query = query.trim().toLowerCase();
    if (!query) {
        searchResults.innerHTML = `
            <div class="text-center text-outline py-8">
                <span class="material-symbols-outlined text-[48px] mb-2 text-outline-variant">find_in_page</span>
                <p class="text-body-md">Hãy gõ gì đó để tìm kiếm bài viết...</p>
            </div>
        `;
        return;
    }

    const matches = ARTICLE_DB.filter(art => 
        art.title.toLowerCase().includes(query) || 
        art.description.toLowerCase().includes(query) || 
        art.category.toLowerCase().includes(query) ||
        art.content.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
        searchResults.innerHTML = `
            <div class="text-center text-outline py-8">
                <span class="material-symbols-outlined text-[48px] mb-2 text-error">sentiment_dissatisfied</span>
                <p class="text-body-md font-semibold text-on-surface">Không tìm thấy bài viết nào phù hợp!</p>
                <p class="text-xs text-outline mt-1">Vui lòng thử từ khóa khác như "mèo", "thức ăn", "pate"</p>
            </div>
        `;
        return;
    }

    searchResults.innerHTML = "";
    matches.forEach(art => {
        const highlightedTitle = highlightMatch(art.title, query);
        const highlightedDesc = highlightMatch(art.description, query);
        
        const item = document.createElement('div');
        item.className = "flex gap-4 p-3 rounded-xl hover:bg-surface-container-low dark:hover:bg-[#252729] cursor-pointer transition-colors items-center border border-transparent hover:border-outline-variant/30";
        item.innerHTML = `
            <img src="${art.image}" class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover flex-shrink-0" alt="${art.title}">
            <div class="flex-grow space-y-1">
                <span class="text-[11px] px-2 py-0.5 bg-primary-container/20 text-primary dark:text-inverse-primary rounded-full font-bold">${art.category}</span>
                <h4 class="font-bold text-body-md text-on-surface dark:text-[#f4f0ef] leading-tight line-clamp-1">${highlightedTitle}</h4>
                <p class="text-xs text-outline line-clamp-1 sm:line-clamp-2">${highlightedDesc}</p>
            </div>
            <span class="material-symbols-outlined text-primary text-[20px] flex-shrink-0">arrow_forward_ios</span>
        `;
        
        item.addEventListener('click', () => {
            toggleSearchModal(false);
            window.location.hash = `#article/${art.id}`;
        });
        searchResults.appendChild(item);
    });
}

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        triggerSearchQuery(e.target.value);
    });
}

// Quick keyword buttons action
document.querySelectorAll('.quick-search-tag').forEach(btn => {
    btn.addEventListener('click', () => {
        const kw = btn.getAttribute('data-keyword');
        if (searchInput) {
            searchInput.value = kw;
            triggerSearchQuery(kw);
        }
    });
});

// Search modal toggle helper
function toggleSearchModal(open) {
    const modal = document.getElementById('search-modal');
    if (open) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        if (searchInput) searchInput.focus();
    } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        if (searchInput) searchInput.value = "";
        searchResults.innerHTML = `
            <div class="text-center text-outline py-8">
                <span class="material-symbols-outlined text-[48px] mb-2 text-outline-variant">find_in_page</span>
                <p class="text-body-md">Hãy gõ gì đó để tìm kiếm bài viết...</p>
            </div>
        `;
    }
}

document.getElementById('trigger-search').addEventListener('click', () => toggleSearchModal(true));
document.getElementById('close-search').addEventListener('click', () => toggleSearchModal(false));
document.getElementById('search-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('search-modal')) {
        toggleSearchModal(false);
    }
});

// ================= DYNAMIC LOCAL STORAGE COMMENT SYSTEM =================
function generateAvatar(name) {
    const firstLetter = name ? name.trim().charAt(0).toUpperCase() : 'A';
    const colors = [
        'bg-[#f28c38] text-white',
        'bg-[#944a00] text-white',
        'bg-[#456805] text-white',
        'bg-[#c5f183] text-[#4b6f0d]',
        'bg-[#aaa59d] text-white',
        'bg-blue-500 text-white',
        'bg-purple-500 text-white',
        'bg-rose-500 text-white'
    ];
    
    // Choose deterministic color based on char code
    const index = firstLetter.charCodeAt(0) % colors.length;
    return { letter: firstLetter, bg: colors[index] };
}

function loadComments(articleId) {
    const allComments = JSON.parse(localStorage.getItem(`comments_art_${articleId}`) || '[]');
    const container = document.getElementById('comments-list');
    const headerTitle = document.getElementById('comments-header-title');
    
    // Count total including replies
    let count = 0;
    allComments.forEach(c => {
        count++;
        if(c.replies) count += c.replies.length;
    });
    headerTitle.textContent = `Bình luận (${count})`;

    container.innerHTML = "";

    if (allComments.length === 0) {
        container.innerHTML = `
            <div class="text-center py-8 text-outline">
                <span class="material-symbols-outlined text-[40px] mb-2">forum</span>
                <p class="text-body-md">Chưa có bình luận nào. Hãy chia sẻ ý kiến của bạn đầu tiên nhé!</p>
            </div>
        `;
        return;
    }

    // Render root comments
    allComments.forEach((comment, cIndex) => {
        const avatar = generateAvatar(comment.author);
        const commentEl = document.createElement('div');
        commentEl.className = "flex gap-4 border-b border-outline-variant/10 pb-6";
        
        let repliesHtml = "";
        if (comment.replies && comment.replies.length > 0) {
            comment.replies.forEach((rep, rIndex) => {
                const repAvatar = generateAvatar(rep.author);
                repliesHtml += `
                    <div class="flex gap-3 bg-surface-container/30 p-3 rounded-xl border-l-2 border-primary/30 mt-3 pl-4">
                        <div class="w-8 h-8 rounded-full ${repAvatar.bg} flex-shrink-0 flex items-center justify-center font-bold text-sm">
                            ${repAvatar.letter}
                        </div>
                        <div class="flex-grow">
                            <p class="font-label-sm text-label-sm text-on-surface dark:text-[#f4f0ef] font-bold">
                                ${rep.author} 
                                <span class="font-normal text-[11px] text-outline ml-2">${rep.time}</span>
                            </p>
                            <p class="mt-1 text-body-md text-on-surface-variant dark:text-outline-variant">${rep.text}</p>
                        </div>
                    </div>
                `;
            });
        }

        commentEl.innerHTML = `
            <div class="w-10 h-10 rounded-full ${avatar.bg} flex-shrink-0 flex items-center justify-center font-bold text-md">
                ${avatar.letter}
            </div>
            <div class="flex-grow space-y-2">
                <div class="bg-surface-container-low dark:bg-[#252729] p-4 rounded-2xl rounded-tl-none">
                    <div class="flex justify-between items-center">
                        <p class="font-label-md text-label-md text-on-surface dark:text-[#f4f0ef] font-bold">
                            ${comment.author} 
                            <span class="font-normal text-[11px] text-outline ml-2">${comment.time}</span>
                        </p>
                    </div>
                    <p class="mt-1 text-body-md text-on-surface-variant dark:text-outline-variant leading-relaxed">${comment.text}</p>
                </div>
                
                <div class="flex gap-4 ml-2 text-label-sm text-outline">
                    <button class="comment-like-btn flex items-center gap-1 hover:text-primary transition-colors ${comment.userLiked ? 'text-primary font-bold' : ''}" onclick="likeComment(${articleId}, ${cIndex})">
                        <span class="material-symbols-outlined text-[16px] ${comment.userLiked ? 'filled' : ''}">thumb_up</span> 
                        Hữu ích (${comment.likes || 0})
                    </button>
                    <button class="comment-reply-btn flex items-center gap-1 hover:text-primary transition-colors" onclick="showReplyBox(this, ${articleId}, ${cIndex})">
                        <span class="material-symbols-outlined text-[16px]">reply</span> Trả lời
                    </button>
                </div>

                <!-- Nested Replies -->
                <div class="space-y-2 mt-2 w-full">
                    ${repliesHtml}
                </div>
            </div>
        `;

        container.appendChild(commentEl);
    });
}

function postComment(articleId) {
    const authorInput = document.getElementById('comment-author-name');
    const emailInput = document.getElementById('comment-author-email');
    const textInput = document.getElementById('comment-text');

    const author = authorInput.value.trim() || "Khách ẩn danh";
    const text = textInput.value.trim();

    if (!text) {
        showToast("Vui lòng nhập nội dung bình luận!", "error");
        return;
    }

    const newComment = {
        author: author,
        email: emailInput.value.trim() || "",
        text: text,
        time: "Vừa xong",
        likes: 0,
        userLiked: false,
        replies: []
    };

    const comments = JSON.parse(localStorage.getItem(`comments_art_${articleId}`) || '[]');
    comments.unshift(newComment); // Add new comment at top
    localStorage.setItem(`comments_art_${articleId}`, JSON.stringify(comments));

    // Reset input fields
    textInput.value = "";
    authorInput.value = "";
    emailInput.value = "";

    showToast("Đã gửi bình luận của bạn thành công!", "success");
    loadComments(articleId);
}

function likeComment(articleId, index) {
    const comments = JSON.parse(localStorage.getItem(`comments_art_${articleId}`) || '[]');
    const comment = comments[index];
    if(!comment) return;

    if (comment.userLiked) {
        comment.likes = Math.max(0, (comment.likes || 0) - 1);
        comment.userLiked = false;
        showToast("Đã bỏ thích bình luận!", "info");
    } else {
        comment.likes = (comment.likes || 0) + 1;
        comment.userLiked = true;
        showToast("Bạn đã thích bình luận này!", "success");
    }

    comments[index] = comment;
    localStorage.setItem(`comments_art_${articleId}`, JSON.stringify(comments));
    loadComments(articleId);
}

function showReplyBox(btnElement, articleId, commentIndex) {
    const parentElement = btnElement.parentElement.parentElement;
    
    // Check if reply box already exists
    const existingBox = parentElement.querySelector('.reply-box');
    if (existingBox) {
        existingBox.remove();
        return;
    }

    const replyBox = document.createElement('div');
    replyBox.className = "reply-box flex gap-3 p-3 bg-surface-container-low dark:bg-[#252729] rounded-xl mt-3";
    replyBox.innerHTML = `
        <input type="text" placeholder="Tên..." class="reply-name-input bg-surface dark:bg-[#1a1c1e] text-on-surface border border-outline-variant/30 rounded-lg px-2 py-1 text-xs w-24 outline-none focus:border-primary">
        <input type="text" placeholder="Viết phản hồi..." class="reply-text-input flex-grow bg-surface dark:bg-[#1a1c1e] text-on-surface border border-outline-variant/30 rounded-lg px-3 py-1 text-xs outline-none focus:border-primary">
        <button class="bg-primary text-on-primary text-xs px-3 py-1 rounded-lg soft-tactile font-bold" onclick="submitReply(this, ${articleId}, ${commentIndex})">Gửi</button>
    `;
    parentElement.appendChild(replyBox);
    replyBox.querySelector('.reply-text-input').focus();
}

function submitReply(btnElement, articleId, commentIndex) {
    const box = btnElement.parentElement;
    const nameInput = box.querySelector('.reply-name-input');
    const textInput = box.querySelector('.reply-text-input');

    const name = nameInput.value.trim() || "Ẩn danh";
    const text = textInput.value.trim();

    if (!text) {
        showToast("Nội dung phản hồi không được trống!", "error");
        return;
    }

    const comments = JSON.parse(localStorage.getItem(`comments_art_${articleId}`) || '[]');
    const comment = comments[commentIndex];
    if (!comment) return;

    if(!comment.replies) comment.replies = [];
    comment.replies.push({
        author: name,
        text: text,
        time: "Vừa xong"
    });

    comments[commentIndex] = comment;
    localStorage.setItem(`comments_art_${articleId}`, JSON.stringify(comments));

    box.remove();
    showToast("Đã gửi phản hồi thành công!", "success");
    loadComments(articleId);
}

// ================= ROUTING ENGINE (SPA CONTROLLER) =================
function handleRouting() {
    const hash = window.location.hash || '#home';
    
    // Hide all views first
    document.getElementById('view-home').classList.add('hidden');
    document.getElementById('view-article').classList.add('hidden');
    document.getElementById('view-bookmarks').classList.add('hidden');

    // Reset navigation header links active state
    document.querySelectorAll('nav a').forEach(link => {
        link.className = "text-on-surface-variant dark:text-outline-variant hover:text-primary dark:hover:text-inverse-primary py-1 transition-all";
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (hash === '#home' || hash.startsWith('#home?')) {
        document.getElementById('view-home').classList.remove('hidden');
        document.getElementById('nav-home').className = "text-primary dark:text-inverse-primary border-b-2 border-primary dark:border-inverse-primary py-1 transition-all font-bold";
        
        // Read Category filter if present in URL query
        const urlParams = new URLSearchParams(hash.split('?')[1] || "");
        const catParam = urlParams.get('cat');
        
        if (catParam && ["Dinh dưỡng", "Chăm sóc", "Sức khỏe"].includes(catParam)) {
            currentCategory = catParam;
        } else {
            currentCategory = "Tất cả";
        }

        // Sync category filter chips classes
        document.querySelectorAll('.cat-filter-btn').forEach(btn => {
            const cat = btn.getAttribute('data-category');
            if (cat === currentCategory) {
                btn.className = "cat-filter-btn px-4 py-2 rounded-full font-label-md text-label-md bg-primary text-on-primary soft-tactile font-bold";
            } else {
                btn.className = "cat-filter-btn px-4 py-2 rounded-full font-label-md text-label-md bg-surface-container-highest dark:bg-[#2d2f31] text-on-surface hover:bg-surface-variant transition-colors";
            }
        });

        // Update sub nav tags in header
        if (currentCategory === "Dinh dưỡng") document.getElementById('nav-dinh-duong').className = "text-primary dark:text-inverse-primary border-b-2 border-primary py-1 font-bold";
        if (currentCategory === "Chăm sóc") document.getElementById('nav-cham-soc').className = "text-primary dark:text-inverse-primary border-b-2 border-primary py-1 font-bold";
        if (currentCategory === "Sức khỏe") document.getElementById('nav-suc-khoe').className = "text-primary dark:text-inverse-primary border-b-2 border-primary py-1 font-bold";

        renderHeroFeatured();
        renderArticlesGrid();

    } else if (hash.startsWith('#article/')) {
        const articleId = parseInt(hash.split('/')[1]);
        const article = ARTICLE_DB.find(art => art.id === articleId);

        if (!article) {
            showToast("Không tìm thấy bài viết!", "error");
            window.location.hash = "#home";
            return;
        }

        document.getElementById('view-article').classList.remove('hidden');
        
        // Render detail views content
        document.getElementById('breadcrumb-category').textContent = article.category;
        document.getElementById('breadcrumb-category').onclick = () => {
            window.location.hash = `#home?cat=${article.category}`;
        };
        document.getElementById('breadcrumb-title').textContent = article.title;
        document.getElementById('article-detail-cat').textContent = article.category;
        document.getElementById('article-detail-title').textContent = article.title;
        document.getElementById('article-detail-date').textContent = article.date;
        document.getElementById('article-detail-readtime').textContent = article.readtime;
        document.getElementById('article-detail-author-name').textContent = article.author;
        document.getElementById('article-detail-author-role').textContent = article.authorRole;
        document.getElementById('article-detail-author-avatar').src = article.authorAvatar;
        document.getElementById('article-detail-img').src = article.image;
        document.getElementById('article-detail-content').innerHTML = article.content;

        // Sync bookmark status icon
        const isBookmarked = bookmarkedIds.includes(article.id);
        const icon = document.getElementById('detail-bookmark-btn').querySelector('.material-symbols-outlined');
        if (isBookmarked) {
            icon.textContent = "bookmark";
            icon.classList.add('filled');
        } else {
            icon.textContent = "bookmark_border";
            icon.classList.remove('filled');
        }

        // Bookmark action hook
        const cloneBtn = document.getElementById('detail-bookmark-btn');
        const newClone = cloneBtn.cloneNode(true);
        cloneBtn.parentNode.replaceChild(newClone, cloneBtn);
        newClone.addEventListener('click', () => toggleBookmark(article.id));

        // Related Posts
        const relatedGrid = document.getElementById('related-posts-grid');
        relatedGrid.innerHTML = "";
        
        const related = ARTICLE_DB.filter(art => art.id !== article.id && art.category === article.category).slice(0, 2);
        related.forEach(rel => {
            const card = document.createElement('div');
            card.className = "bg-surface-container-lowest dark:bg-[#1a1c1e] rounded-xl overflow-hidden ambient-glow border border-outline-variant/30 hover:scale-[1.01] transition-transform cursor-pointer flex flex-col";
            card.innerHTML = `
                <div onclick="window.location.hash='#article/${rel.id}'" class="aspect-video">
                    <img class="w-full h-full object-cover" src="${rel.image}" alt="${rel.title}">
                </div>
                <div class="p-5 flex-grow flex flex-col justify-between space-y-2">
                    <div>
                        <span class="inline-block px-3 py-1 bg-secondary-container dark:bg-secondary-container/20 text-on-secondary-container dark:text-[#c5f183] rounded-full text-label-sm font-bold mb-2">${rel.category}</span>
                        <h4 class="font-headline-sm text-headline-sm text-on-surface dark:text-[#f4f0ef] leading-snug line-clamp-2">${rel.title}</h4>
                    </div>
                    <p class="text-outline text-body-sm pt-2 border-t border-outline-variant/10 mt-auto">${rel.date} • ${rel.readtime}</p>
                </div>
            `;
            relatedGrid.appendChild(card);
        });

        // Load comments board
        loadComments(article.id);

        // Comments send action hook
        const submitBtn = document.getElementById('submit-comment-btn');
        const newSubmitBtn = submitBtn.cloneNode(true);
        submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);
        newSubmitBtn.addEventListener('click', () => postComment(article.id));

        // Sharing buttons action
        document.querySelectorAll('.share-fb-btn').forEach(btn => {
            btn.onclick = () => showToast("Đang mở hộp thoại chia sẻ Facebook...", "success");
        });
        document.querySelectorAll('.share-zalo-btn').forEach(btn => {
            btn.onclick = () => showToast("Đang mở hộp thoại chia sẻ Zalo...", "success");
        });

    } else if (hash === '#bookmarks') {
        document.getElementById('view-bookmarks').classList.remove('hidden');
        document.getElementById('nav-bookmarks').className = "text-primary dark:text-inverse-primary border-b-2 border-primary py-1 font-bold flex items-center gap-1";
        renderBookmarksPage();
    }
}

// ================= GENERAL GLOBAL LISTENERS =================

// Category chips filters on click
document.querySelectorAll('.cat-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category');
        if (cat === "Tất cả") {
            window.location.hash = "#home";
        } else {
            window.location.hash = `#home?cat=${cat}`;
        }
    });
});

// Copy link action (simulated custom toast)
function copyLinkAction() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        showToast("Đã sao chép liên kết vào bộ nhớ tạm thành công!", "success");
    }).catch(() => {
        // Fallback if clip fails
        showToast("Đã sao chép liên kết cẩm nang!", "success");
    });
}
document.getElementById('copy-top-link').addEventListener('click', copyLinkAction);
document.querySelectorAll('.copy-bottom-link').forEach(btn => {
    btn.addEventListener('click', copyLinkAction);
});

// Theme Toggle logic
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Load initial theme from localStorage
const storedTheme = localStorage.getItem('stitch_theme') || 'light';
if (storedTheme === 'dark') {
    htmlElement.classList.add('dark');
    if (themeToggleBtn) themeToggleBtn.textContent = 'light_mode';
} else {
    htmlElement.classList.remove('dark');
    if (themeToggleBtn) themeToggleBtn.textContent = 'dark_mode';
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        htmlElement.classList.toggle('dark');
        const isDark = htmlElement.classList.contains('dark');
        themeToggleBtn.textContent = isDark ? 'light_mode' : 'dark_mode';
        localStorage.setItem('stitch_theme', isDark ? 'dark' : 'light');
        showToast(isDark ? "Đã chuyển sang giao diện Tối!" : "Đã chuyển sang giao diện Sáng!", "info");
    });
}

// Drawer slider action mobile
const openDrawerBtn = document.getElementById('open-drawer');
const closeDrawerBtn = document.getElementById('close-drawer');
const drawerOverlay = document.getElementById('drawer-overlay');
const drawerContent = document.getElementById('drawer-content');

function toggleDrawer(open) {
    if (open) {
        drawerOverlay.classList.remove('hidden');
        setTimeout(() => {
            drawerOverlay.classList.remove('opacity-0');
            drawerOverlay.classList.add('opacity-100');
            drawerContent.classList.remove('-translate-x-full');
            drawerContent.classList.add('translate-x-0');
        }, 10);
    } else {
        drawerOverlay.classList.add('opacity-0');
        drawerOverlay.classList.remove('opacity-100');
        drawerContent.classList.add('-translate-x-full');
        drawerContent.classList.remove('translate-x-0');
        setTimeout(() => {
            drawerOverlay.classList.add('hidden');
        }, 300);
    }
}

if (openDrawerBtn) openDrawerBtn.addEventListener('click', () => toggleDrawer(true));
if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', () => toggleDrawer(false));
if (drawerOverlay) {
    drawerOverlay.addEventListener('click', (e) => {
        if (e.target === drawerOverlay) {
            toggleDrawer(false);
        }
    });
}

// Interactive Newsletter Submit
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input').value;
        showToast(`Cảm ơn! Cẩm nang PDF đã được gửi đến email: ${email}`, "success");
        e.target.reset();
        runConfetti();
    });
}

// Listen for router changes
window.addEventListener('hashchange', handleRouting);

// Initial setup on load
window.addEventListener('DOMContentLoaded', () => {
    updateCategoryCounts();
    handleRouting();
    
    // Set simple active scale haptic triggers
    document.querySelectorAll('button, a').forEach(btn => {
        btn.addEventListener('touchstart', function() {
            this.classList.add('scale-95');
        });
        btn.addEventListener('touchend', function() {
            this.classList.remove('scale-95');
        });
    });
});
