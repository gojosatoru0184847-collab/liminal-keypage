// Lấy các phần tử DOM
const getCookieBtn = document.getElementById('getCookieBtn');
const copyBtn = document.getElementById('copyBtn');
const cookieOutput = document.getElementById('cookieOutput');
const formatSelect = document.getElementById('formatSelect');

// Hàm để định dạng cookie sang chuẩn Netscape
function formatNetscape(cookies, url) {
  let defaultDomain = new URL(url).hostname;
  let netscapeString = "# Netscape HTTP Cookie File\n# This is a generated file! Do not edit.\n\n";
  cookies.forEach(cookie => {
    let domain = cookie.domain || defaultDomain;
    let flag = cookie.hostOnly ? "FALSE" : "TRUE";
    let path = cookie.path || "/";
    let secure = cookie.secure ? "TRUE" : "FALSE";
    let expiration = cookie.expirationDate ? cookie.expirationDate : "2147483647";
    netscapeString += `${domain}\t${flag}\t${path}\t${secure}\t${expiration}\t${cookie.name}\t${cookie.value}\n`;
  });
  return netscapeString;
}

// Hàm chính để lấy cookie của tab hiện tại
async function getCurrentTabCookies() {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (tab && tab.url) {
    try {
      let cookies = await chrome.cookies.getAll({ url: tab.url });
      let outputString = "";

      if (cookies.length > 0) {
        const selectedFormat = formatSelect.value;

        if (selectedFormat === 'header-string') {
          outputString = cookies.map(c => `${c.name}=${c.value}`).join('; ');
        } else if (selectedFormat === 'netscape') {
          outputString = formatNetscape(cookies, tab.url);
        } else { // Mặc định là JSON
          outputString = JSON.stringify(cookies, null, 2);
        }
        
        // Hiển thị kết quả
        cookieOutput.value = outputString;
        copyBtn.disabled = false;
      } else {
        cookieOutput.value = "Không tìm thấy cookie nào cho trang này.";
        copyBtn.disabled = true;
      }
    } catch (error) {
      console.error("Lỗi khi lấy cookie:", error);
      cookieOutput.value = "Đã xảy ra lỗi. Vui lòng kiểm tra console để biết chi tiết.";
      copyBtn.disabled = true;
    }
  } else {
    cookieOutput.value = "Không thể lấy thông tin tab. Hãy đảm bảo bạn đang ở trên một trang web.";
    copyBtn.disabled = true;
  }
}

// Gán sự kiện click cho nút "Lấy Cookie"
getCookieBtn.addEventListener('click', getCurrentTabCookies);

// Gán sự kiện click cho nút "Sao chép"
copyBtn.addEventListener('click', () => {
  const cookieText = cookieOutput.value;
  if (cookieText) {
    navigator.clipboard.writeText(cookieText)
      .then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = "Đã sao chép!";
        setTimeout(() => {
          copyBtn.textContent = originalText;
        }, 2000);
      })
      .catch(err => {
        console.error('Không thể sao chép văn bản: ', err);
        alert("Sao chép thất bại.");
      });
  }
});


// --- BỔ SUNG: ĐỌC VÀ HIỂN THỊ MÃ NHẬN DẠNG ---
// Lấy thông tin từ manifest.json
const manifest = chrome.runtime.getManifest();
// Lấy phần tử HTML để hiển thị ID
const extensionIdElement = document.getElementById('extension-id');

// Nếu cả hai đều tồn tại, hiển thị mã nhận dạng
if (manifest && manifest.extension_id_code && extensionIdElement) {
  extensionIdElement.textContent = `ID: ${manifest.extension_id_code}`;
}