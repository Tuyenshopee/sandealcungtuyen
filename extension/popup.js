// popup.js

const input = document.getElementById("linkInput");
const result = document.getElementById("result");
const loading = document.getElementById("loading");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

// Nút lấy link
generateBtn.addEventListener("click", async () => {

    const link = input.value.trim();

    if (!link) {
        alert("Vui lòng dán link Shopee!");
        return;
    }

    loading.style.display = "block";
    generateBtn.disabled = true;

    try {

        // Giả lập chờ 1 giây
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Hiện kết quả (tạm thời)
        result.value = link;

    } catch (err) {

        alert("Có lỗi xảy ra!");

        console.error(err);

    } finally {

        loading.style.display = "none";
        generateBtn.disabled = false;

    }

});


// Nút Copy
copyBtn.addEventListener("click", async () => {

    if (!result.value) {
        alert("Chưa có link để copy!");
        return;
    }

    try {

        await navigator.clipboard.writeText(result.value);

        copyBtn.textContent = "✅ Đã copy";

        setTimeout(() => {
            copyBtn.textContent = "📋 COPY";
        }, 1500);

    } catch (err) {

        alert("Không thể copy!");

    }

});