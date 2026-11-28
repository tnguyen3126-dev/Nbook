// Dữ liệu chương trình học Lớp 2 (50 tiết × 5 câu hỏi)
window.CURRICULUM_G2 = {
  "2": {
    "grade": 2,
    "title": "Lớp 2",
    "subtitle": "Cộng trừ có nhớ, làm quen phép nhân chia, câu kể và khám phá tự nhiên",
    "mascot": "🐰",
    "color": "#4ECDC4",
    "khanRef": "",
    "subjects": [
      {
        "id": "toan-2",
        "name": "Toán học",
        "icon": "🔢",
        "color": "#4ECDC4",
        "topics": [
          {
            "id": "toan-2-01-so-hang-tong",
            "lessonNo": 1,
            "title": "Số hạng - Tổng & Số bị trừ - Số trừ - Hiệu",
            "icon": "🧮",
            "description": "Làm quen tên gọi các số trong phép cộng và phép trừ!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🧮 1. Gọi tên các số trong phép tính</h3>\n  <p>Trong phép cộng, các số được cộng gọi là <strong>số hạng</strong>, kết quả gọi là <strong>tổng</strong>.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🍎🍎🍎 + 🍎🍎 = 🍎🍎🍎🍎🍎</div>\n    <div>3 + 2 = 5 → số hạng: 3 và 2, tổng: 5</div>\n  </div>\n  <ul>\n    <li>Phép cộng: <strong>Số hạng + Số hạng = Tổng</strong></li>\n    <li>Phép trừ: <strong>Số bị trừ − Số trừ = Hiệu</strong></li>\n    <li>Ví dụ: 9 − 4 = 5 → 9 là số bị trừ, 4 là số trừ, 5 là hiệu</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Tổng là kết quả của phép cộng, Hiệu là kết quả của phép trừ!\n  </div>\n</div>\n",
            "visualAid": "🍎🍎🍎 + 🍎🍎 = 5 → Tổng là 5",
            "questions": [
              {
                "id": "toan-2-01-so-hang-tong-q1",
                "type": "multiple-choice",
                "prompt": "Trong phép cộng 35 + 24 = 59, số 59 được gọi là gì?",
                "visual": "35 + 24 = 59",
                "options": [
                  "Số hạng",
                  "Tổng",
                  "Hiệu",
                  "Số trừ"
                ],
                "correctIndex": 1,
                "hint": "Kết quả của phép cộng có tên gọi riêng đó!",
                "explanation": "Kết quả của phép cộng gọi là tổng. Vậy 59 là tổng."
              },
              {
                "id": "toan-2-01-so-hang-tong-q2",
                "type": "multiple-choice",
                "prompt": "Trong phép trừ 48 − 15 = 33, số 48 được gọi là gì?",
                "visual": "48 − 15 = 33",
                "options": [
                  "Số bị trừ",
                  "Số trừ",
                  "Hiệu",
                  "Tổng"
                ],
                "correctIndex": 0,
                "hint": "Số đứng đầu, bị lấy bớt đi, gọi là số bị trừ.",
                "explanation": "Trong phép trừ, số đứng đầu là số bị trừ. Vậy 48 là số bị trừ."
              },
              {
                "id": "toan-2-01-so-hang-tong-q3",
                "type": "multiple-choice",
                "prompt": "Tổng của 27 và 12 là bao nhiêu?",
                "visual": "27 + 12 = ?",
                "options": [
                  "37",
                  "38",
                  "39",
                  "40"
                ],
                "correctIndex": 2,
                "hint": "Tổng là kết quả của phép cộng 27 + 12.",
                "explanation": "27 + 12 = 39. Vậy tổng là 39."
              },
              {
                "id": "toan-2-01-so-hang-tong-q4",
                "type": "multiple-choice",
                "prompt": "Hiệu của 50 và 20 là bao nhiêu?",
                "visual": "50 − 20 = ?",
                "options": [
                  "70",
                  "30",
                  "20",
                  "25"
                ],
                "correctIndex": 1,
                "hint": "Hiệu là kết quả của phép trừ 50 − 20.",
                "explanation": "50 − 20 = 30. Vậy hiệu là 30."
              },
              {
                "id": "toan-2-01-so-hang-tong-q5",
                "type": "multiple-choice",
                "prompt": "Trong phép trừ 76 − 24 = 52, số 24 được gọi là gì?",
                "visual": "76 − 24 = 52",
                "options": [
                  "Số bị trừ",
                  "Hiệu",
                  "Tổng",
                  "Số trừ"
                ],
                "correctIndex": 3,
                "hint": "Số đứng sau dấu trừ là số bị bớt đi.",
                "explanation": "Số đứng sau dấu trừ gọi là số trừ. Vậy 24 là số trừ."
              }
            ]
          },
          {
            "id": "toan-2-02-tia-so",
            "lessonNo": 2,
            "title": "Tia số & Số liền trước, số liền sau",
            "icon": "📏",
            "description": "Đi trên tia số và tìm số đứng ngay trước, ngay sau!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>📏 2. Tia số và các số liền nhau</h3>\n  <p>Trên tia số, các số được xếp theo thứ tự từ bé đến lớn. Số đứng bên phải thì lớn hơn.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>0 ➜ 1 ➜ 2 ➜ 3 ➜ 4 ➜ 5 ➜ 6</div>\n    <div>🐸 nhảy từ 5 sang 6: số 6 là số liền sau của 5</div>\n  </div>\n  <ul>\n    <li>Số liền sau = số đó <strong>+ 1</strong></li>\n    <li>Số liền trước = số đó <strong>− 1</strong></li>\n    <li>Ví dụ: liền trước của 20 là 19, liền sau của 20 là 21</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Đi sang phải thì cộng thêm, đi sang trái thì bớt đi!\n  </div>\n</div>\n",
            "visualAid": "🐸 19 ➜ 20 ➜ 21 : số 20 có liền trước là 19, liền sau là 21",
            "questions": [
              {
                "id": "toan-2-02-tia-so-q1",
                "type": "multiple-choice",
                "prompt": "Số liền sau của 39 là số nào?",
                "visual": "39 ➜ ?",
                "options": [
                  "38",
                  "40",
                  "41",
                  "30"
                ],
                "correctIndex": 1,
                "hint": "Số liền sau là số đó cộng thêm 1.",
                "explanation": "39 + 1 = 40. Số liền sau của 39 là 40."
              },
              {
                "id": "toan-2-02-tia-so-q2",
                "type": "multiple-choice",
                "prompt": "Số liền trước của 80 là số nào?",
                "visual": "? ➜ 80",
                "options": [
                  "79",
                  "81",
                  "70",
                  "90"
                ],
                "correctIndex": 0,
                "hint": "Số liền trước là số đó bớt đi 1.",
                "explanation": "80 − 1 = 79. Số liền trước của 80 là 79."
              },
              {
                "id": "toan-2-02-tia-so-q3",
                "type": "multiple-choice",
                "prompt": "Trên tia số, hãy tìm số còn thiếu: 10, 20, 30, ?, 50",
                "visual": "10 ➜ 20 ➜ 30 ➜ ❓ ➜ 50",
                "options": [
                  "35",
                  "40",
                  "45",
                  "60"
                ],
                "correctIndex": 1,
                "hint": "Mỗi bước nhảy tăng thêm 10.",
                "explanation": "30 + 10 = 40. Số còn thiếu là 40."
              },
              {
                "id": "toan-2-02-tia-so-q4",
                "type": "multiple-choice",
                "prompt": "Số liền trước của 100 là số nào?",
                "visual": "? ➜ 100",
                "options": [
                  "101",
                  "90",
                  "99",
                  "98"
                ],
                "correctIndex": 2,
                "hint": "Lấy 100 bớt đi 1.",
                "explanation": "100 − 1 = 99. Số liền trước của 100 là 99."
              },
              {
                "id": "toan-2-02-tia-so-q5",
                "type": "multiple-choice",
                "prompt": "Trên tia số, hãy tìm số còn thiếu: 0, 5, 10, 15, ?",
                "visual": "0 ➜ 5 ➜ 10 ➜ 15 ➜ ❓",
                "options": [
                  "16",
                  "18",
                  "20",
                  "25"
                ],
                "correctIndex": 2,
                "hint": "Mỗi bước nhảy tăng thêm 5.",
                "explanation": "15 + 5 = 20. Số còn thiếu là 20."
              }
            ]
          },
          {
            "id": "toan-2-03-cong-qua-10",
            "lessonNo": 3,
            "title": "Phép cộng qua 10 trong phạm vi 20",
            "icon": "➕",
            "description": "Học mẹo tách số để cộng qua 10 thật nhanh!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>➕ 3. Cộng qua 10 bằng cách tách số</h3>\n  <p>Khi cộng hai số mà tổng lớn hơn 10, ta tách một số để <strong>lấp đầy 10</strong> trước.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>9 + 4: lấy 1 từ số 4 gộp với 9 được 10</div>\n    <div>9 + 4 = 9 + 1 + 3 = 10 + 3 = 13 🎉</div>\n  </div>\n  <ul>\n    <li>Bước 1: Tách số để được 10</li>\n    <li>Bước 2: Cộng phần còn lại vào 10</li>\n    <li>8 + 7 = 8 + 2 + 5 = 10 + 5 = 15</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Cứ nghĩ đến số 10 tròn trịa, cộng với số lẻ là xong!\n  </div>\n</div>\n",
            "visualAid": "🔟 + 🍎🍎🍎 = 13 (9 + 4 = 10 + 3)",
            "questions": [
              {
                "id": "toan-2-03-cong-qua-10-q1",
                "type": "multiple-choice",
                "prompt": "Tính: 9 + 4 = ?",
                "visual": "🍎🍎🍎🍎🍎🍎🍎🍎🍎 + 🍎🍎🍎🍎",
                "options": [
                  "12",
                  "13",
                  "14",
                  "15"
                ],
                "correctIndex": 1,
                "hint": "Lấy 1 từ số 4 để 9 + 1 = 10, rồi cộng 3.",
                "explanation": "9 + 4 = 9 + 1 + 3 = 10 + 3 = 13."
              },
              {
                "id": "toan-2-03-cong-qua-10-q2",
                "type": "multiple-choice",
                "prompt": "Tính: 8 + 7 = ?",
                "visual": "8 + 7 = ?",
                "options": [
                  "14",
                  "16",
                  "15",
                  "13"
                ],
                "correctIndex": 2,
                "hint": "Tách 7 thành 2 và 5: 8 + 2 = 10.",
                "explanation": "8 + 7 = 8 + 2 + 5 = 10 + 5 = 15."
              },
              {
                "id": "toan-2-03-cong-qua-10-q3",
                "type": "multiple-choice",
                "prompt": "Tính: 6 + 5 = ?",
                "visual": "🌸🌸🌸🌸🌸🌸 + 🌸🌸🌸🌸🌸",
                "options": [
                  "11",
                  "10",
                  "12",
                  "9"
                ],
                "correctIndex": 0,
                "hint": "Tách 5 thành 4 và 1: 6 + 4 = 10.",
                "explanation": "6 + 5 = 6 + 4 + 1 = 10 + 1 = 11."
              },
              {
                "id": "toan-2-03-cong-qua-10-q4",
                "type": "multiple-choice",
                "prompt": "Lan có 7 bông hoa, Mai có 8 bông hoa. Hỏi hai bạn có tất cả bao nhiêu bông hoa?",
                "visual": "🌷×7 + 🌷×8 = ?",
                "options": [
                  "14",
                  "16",
                  "15",
                  "13"
                ],
                "correctIndex": 2,
                "hint": "Làm phép cộng 7 + 8, tách 8 thành 3 và 5.",
                "explanation": "7 + 8 = 7 + 3 + 5 = 15. Hai bạn có 15 bông hoa."
              },
              {
                "id": "toan-2-03-cong-qua-10-q5",
                "type": "multiple-choice",
                "prompt": "Tính: 9 + 9 = ?",
                "visual": "9 + 9 = ?",
                "options": [
                  "16",
                  "17",
                  "19",
                  "18"
                ],
                "correctIndex": 3,
                "hint": "Tách 9 thành 1 và 8: 9 + 1 = 10.",
                "explanation": "9 + 9 = 9 + 1 + 8 = 10 + 8 = 18."
              }
            ]
          },
          {
            "id": "toan-2-04-tru-qua-10",
            "lessonNo": 4,
            "title": "Phép trừ qua 10 trong phạm vi 20",
            "icon": "➖",
            "description": "Trừ qua 10 bằng cách trừ về 10 trước!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>➖ 4. Trừ qua 10 bằng cách tách số</h3>\n  <p>Khi trừ mà phải mượn qua 10, ta <strong>trừ về 10 trước</strong>, rồi trừ tiếp phần còn lại.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>13 − 5: trừ 3 để về 10, rồi trừ tiếp 2</div>\n    <div>13 − 5 = 13 − 3 − 2 = 10 − 2 = 8 🎉</div>\n  </div>\n  <ul>\n    <li>Bước 1: Trừ số lẻ ở hàng đơn vị để về 10</li>\n    <li>Bước 2: Trừ nốt phần còn lại</li>\n    <li>15 − 8 = 15 − 5 − 3 = 10 − 3 = 7</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Về 10 trước, rồi trừ nốt phần còn lại!\n  </div>\n</div>\n",
            "visualAid": "13 − 5 = 13 − 3 − 2 = 8",
            "questions": [
              {
                "id": "toan-2-04-tru-qua-10-q1",
                "type": "multiple-choice",
                "prompt": "Tính: 13 − 5 = ?",
                "visual": "13 − 5 = ?",
                "options": [
                  "7",
                  "8",
                  "9",
                  "18"
                ],
                "correctIndex": 1,
                "hint": "Trừ 3 để về 10, rồi trừ tiếp 2.",
                "explanation": "13 − 5 = 13 − 3 − 2 = 10 − 2 = 8."
              },
              {
                "id": "toan-2-04-tru-qua-10-q2",
                "type": "multiple-choice",
                "prompt": "Tính: 15 − 8 = ?",
                "visual": "15 − 8 = ?",
                "options": [
                  "7",
                  "8",
                  "6",
                  "9"
                ],
                "correctIndex": 0,
                "hint": "Trừ 5 để về 10, rồi trừ tiếp 3.",
                "explanation": "15 − 8 = 15 − 5 − 3 = 10 − 3 = 7."
              },
              {
                "id": "toan-2-04-tru-qua-10-q3",
                "type": "multiple-choice",
                "prompt": "Tính: 12 − 9 = ?",
                "visual": "12 − 9 = ?",
                "options": [
                  "4",
                  "2",
                  "3",
                  "21"
                ],
                "correctIndex": 2,
                "hint": "Trừ 2 để về 10, rồi trừ tiếp 7.",
                "explanation": "12 − 9 = 12 − 2 − 7 = 10 − 7 = 3."
              },
              {
                "id": "toan-2-04-tru-qua-10-q4",
                "type": "multiple-choice",
                "prompt": "Bé có 14 cái kẹo 🍬, bé ăn 6 cái. Hỏi bé còn lại bao nhiêu cái kẹo?",
                "visual": "🍬×14 − 🍬×6 = ?",
                "options": [
                  "8",
                  "9",
                  "7",
                  "10"
                ],
                "correctIndex": 0,
                "hint": "Làm phép trừ 14 − 6.",
                "explanation": "14 − 6 = 14 − 4 − 2 = 10 − 2 = 8. Bé còn 8 cái kẹo."
              },
              {
                "id": "toan-2-04-tru-qua-10-q5",
                "type": "multiple-choice",
                "prompt": "Tính: 16 − 7 = ?",
                "visual": "16 − 7 = ?",
                "options": [
                  "8",
                  "9",
                  "10",
                  "7"
                ],
                "correctIndex": 1,
                "hint": "Trừ 6 để về 10, rồi trừ tiếp 1.",
                "explanation": "16 − 7 = 16 − 6 − 1 = 10 − 1 = 9."
              }
            ]
          },
          {
            "id": "toan-2-05-cong-co-nho-100",
            "lessonNo": 5,
            "title": "Phép cộng có nhớ trong phạm vi 100",
            "icon": "🔢",
            "description": "Đặt tính rồi tính phép cộng có nhớ trong phạm vi 100!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🔢 5. Cộng có nhớ từ hàng đơn vị sang hàng chục</h3>\n  <p>Khi cộng hàng đơn vị được từ 10 trở lên, ta viết chữ số đơn vị và <strong>nhớ 1 sang hàng chục</strong>.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>28 + 15: 8 + 5 = 13 → viết 3, nhớ 1</div>\n    <div>Hàng chục: 2 + 1 = 3, thêm 1 bằng 4 → Kết quả: 43 ✨</div>\n  </div>\n  <ul>\n    <li>Đặt tính thẳng cột: hàng đơn vị thẳng hàng đơn vị, hàng chục thẳng hàng chục</li>\n    <li>Cộng từ phải sang trái (hàng đơn vị trước)</li>\n    <li>Đừng quên cộng thêm 1 đã nhớ vào hàng chục!</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Đơn vị cộng đơn vị quá 10 thì nhớ 1 sang hàng chục!\n  </div>\n</div>\n",
            "visualAid": "28 + 15 = 43 (8 + 5 = 13 viết 3 nhớ 1; 2 + 1 + 1 = 4)",
            "questions": [
              {
                "id": "toan-2-05-cong-co-nho-100-q1",
                "type": "multiple-choice",
                "prompt": "Tính: 28 + 15 = ?",
                "visual": "28 + 15 = ?",
                "options": [
                  "33",
                  "43",
                  "42",
                  "53"
                ],
                "correctIndex": 1,
                "hint": "8 + 5 = 13, viết 3 nhớ 1. Hàng chục: 2 + 1 + 1 = 4.",
                "explanation": "28 + 15 = 43."
              },
              {
                "id": "toan-2-05-cong-co-nho-100-q2",
                "type": "multiple-choice",
                "prompt": "Tính: 47 + 26 = ?",
                "visual": "47 + 26 = ?",
                "options": [
                  "63",
                  "74",
                  "73",
                  "72"
                ],
                "correctIndex": 2,
                "hint": "7 + 6 = 13, viết 3 nhớ 1. Hàng chục: 4 + 2 + 1 = 7.",
                "explanation": "47 + 26 = 73."
              },
              {
                "id": "toan-2-05-cong-co-nho-100-q3",
                "type": "multiple-choice",
                "prompt": "Tính: 54 + 36 = ?",
                "visual": "54 + 36 = ?",
                "options": [
                  "80",
                  "90",
                  "89",
                  "91"
                ],
                "correctIndex": 1,
                "hint": "4 + 6 = 10, viết 0 nhớ 1. Hàng chục: 5 + 3 + 1 = 9.",
                "explanation": "54 + 36 = 90."
              },
              {
                "id": "toan-2-05-cong-co-nho-100-q4",
                "type": "multiple-choice",
                "prompt": "Lớp 2A có 18 bạn nam và 17 bạn nữ. Hỏi lớp 2A có tất cả bao nhiêu bạn?",
                "visual": "👦×18 + 👧×17 = ?",
                "options": [
                  "35 bạn",
                  "25 bạn",
                  "34 bạn",
                  "36 bạn"
                ],
                "correctIndex": 0,
                "hint": "Cộng 18 + 17: 8 + 7 = 15 viết 5 nhớ 1.",
                "explanation": "18 + 17 = 35. Lớp 2A có 35 bạn."
              },
              {
                "id": "toan-2-05-cong-co-nho-100-q5",
                "type": "multiple-choice",
                "prompt": "Tính: 65 + 29 = ?",
                "visual": "65 + 29 = ?",
                "options": [
                  "84",
                  "95",
                  "93",
                  "94"
                ],
                "correctIndex": 3,
                "hint": "5 + 9 = 14, viết 4 nhớ 1. Hàng chục: 6 + 2 + 1 = 9.",
                "explanation": "65 + 29 = 94."
              }
            ]
          },
          {
            "id": "toan-2-06-tru-co-nho-100",
            "lessonNo": 6,
            "title": "Phép trừ có nhớ trong phạm vi 100",
            "icon": "✂️",
            "description": "Đặt tính rồi tính phép trừ có nhớ trong phạm vi 100!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>✂️ 6. Trừ có nhớ trong phạm vi 100</h3>\n  <p>Khi chữ số hàng đơn vị không đủ trừ, ta <strong>mượn 1 chục</strong> (10 đơn vị) để trừ rồi trả 1 vào hàng chục.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>42 − 15: 2 không trừ được 5, lấy 12 − 5 = 7, viết 7 nhớ 1</div>\n    <div>Hàng chục: 1 thêm 1 bằng 2, 4 − 2 = 2 → Kết quả: 27 ✨</div>\n  </div>\n  <ul>\n    <li>Đặt tính thẳng cột, trừ từ phải sang trái</li>\n    <li>Hàng đơn vị thiếu thì mượn 1 chục thành 10 + đơn vị</li>\n    <li>Trả 1 chục đã mượn khi trừ hàng chục</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Mượn 1 chục ở hàng đơn vị thì nhớ trả 1 ở hàng chục nhé!\n  </div>\n</div>\n",
            "visualAid": "42 − 15 = 27 (12 − 5 = 7 nhớ 1; 4 − 2 = 2)",
            "questions": [
              {
                "id": "toan-2-06-tru-co-nho-100-q1",
                "type": "multiple-choice",
                "prompt": "Tính: 42 − 15 = ?",
                "visual": "42 − 15 = ?",
                "options": [
                  "27",
                  "37",
                  "23",
                  "33"
                ],
                "correctIndex": 0,
                "hint": "12 − 5 = 7, viết 7 nhớ 1. Hàng chục: 4 − (1 + 1) = 2.",
                "explanation": "42 − 15 = 27."
              },
              {
                "id": "toan-2-06-tru-co-nho-100-q2",
                "type": "multiple-choice",
                "prompt": "Tính: 60 − 24 = ?",
                "visual": "60 − 24 = ?",
                "options": [
                  "46",
                  "36",
                  "34",
                  "44"
                ],
                "correctIndex": 1,
                "hint": "10 − 4 = 6, viết 6 nhớ 1. Hàng chục: 6 − (2 + 1) = 3.",
                "explanation": "60 − 24 = 36."
              },
              {
                "id": "toan-2-06-tru-co-nho-100-q3",
                "type": "multiple-choice",
                "prompt": "Tính: 71 − 38 = ?",
                "visual": "71 − 38 = ?",
                "options": [
                  "43",
                  "37",
                  "33",
                  "47"
                ],
                "correctIndex": 2,
                "hint": "11 − 8 = 3, viết 3 nhớ 1. Hàng chục: 7 − 4 = 3.",
                "explanation": "71 − 38 = 33."
              },
              {
                "id": "toan-2-06-tru-co-nho-100-q4",
                "type": "multiple-choice",
                "prompt": "Cửa hàng có 53 quả bóng bay 🎈, đã bán 19 quả. Hỏi còn lại bao nhiêu quả bóng bay?",
                "visual": "🎈×53 − 🎈×19 = ?",
                "options": [
                  "44 quả",
                  "36 quả",
                  "32 quả",
                  "34 quả"
                ],
                "correctIndex": 3,
                "hint": "Lấy 53 − 19: 13 − 9 = 4, nhớ 1.",
                "explanation": "53 − 19 = 34. Còn lại 34 quả bóng bay."
              },
              {
                "id": "toan-2-06-tru-co-nho-100-q5",
                "type": "multiple-choice",
                "prompt": "Tính: 100 − 45 = ?",
                "visual": "100 − 45 = ?",
                "options": [
                  "65",
                  "55",
                  "45",
                  "50"
                ],
                "correctIndex": 1,
                "hint": "100 bớt 40 còn 60, 60 bớt 5 còn 55.",
                "explanation": "100 − 45 = 55."
              }
            ]
          },
          {
            "id": "toan-2-07-nhieu-hon-it-hon",
            "lessonNo": 7,
            "title": "Bài toán về nhiều hơn, ít hơn",
            "icon": "⚖️",
            "description": "Giải bài toán có lời văn về nhiều hơn và ít hơn!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>⚖️ 7. Bài toán nhiều hơn và ít hơn</h3>\n  <p>Muốn tìm số lớn hơn (nhiều hơn) ta làm <strong>phép cộng</strong>. Muốn tìm số bé hơn (ít hơn) ta làm <strong>phép trừ</strong>.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🐰 Thỏ có 8 củ cà rốt. Sóc có nhiều hơn Thỏ 3 củ → Sóc có: 8 + 3 = 11 củ</div>\n    <div>🐿️ Nếu Gấu có ít hơn Thỏ 2 củ → Gấu có: 8 − 2 = 6 củ</div>\n  </div>\n  <ul>\n    <li>Nhiều hơn bao nhiêu → <strong>Cộng thêm (+)</strong></li>\n    <li>Ít hơn bao nhiêu → <strong>Trừ bớt (−)</strong></li>\n    <li>Đọc kỹ xem ai có nhiều hơn, ai có ít hơn!</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Nhiều hơn thì cộng, ít hơn thì trừ!\n  </div>\n</div>\n",
            "visualAid": "🐰 8 củ + thêm 3 = 11 củ (nhiều hơn)",
            "questions": [
              {
                "id": "toan-2-07-nhieu-hon-it-hon-q1",
                "type": "multiple-choice",
                "prompt": "An có 12 quyển vở. Bình có nhiều hơn An 5 quyển vở. Hỏi Bình có bao nhiêu quyển vở?",
                "visual": "📓×12 + 📓×5 = ?",
                "options": [
                  "7 quyển",
                  "17 quyển",
                  "15 quyển",
                  "18 quyển"
                ],
                "correctIndex": 1,
                "hint": "Bình có nhiều hơn An nên ta lấy 12 + 5.",
                "explanation": "12 + 5 = 17. Bình có 17 quyển vở."
              },
              {
                "id": "toan-2-07-nhieu-hon-it-hon-q2",
                "type": "multiple-choice",
                "prompt": "Cây cam có 25 quả. Cây bưởi có ít hơn cây cam 8 quả. Hỏi cây bưởi có bao nhiêu quả?",
                "visual": "🍊×25 − 8 = ?",
                "options": [
                  "17 quả",
                  "33 quả",
                  "18 quả",
                  "15 quả"
                ],
                "correctIndex": 0,
                "hint": "Ít hơn 8 quả nên ta lấy 25 − 8.",
                "explanation": "25 − 8 = 17. Cây bưởi có 17 quả."
              },
              {
                "id": "toan-2-07-nhieu-hon-it-hon-q3",
                "type": "multiple-choice",
                "prompt": "Tổ 1 trồng được 16 cây hoa. Tổ 2 trồng được nhiều hơn Tổ 1 là 9 cây. Hỏi Tổ 2 trồng được bao nhiêu cây hoa?",
                "visual": "🌻×16 + 🌻×9 = ?",
                "options": [
                  "24 cây",
                  "7 cây",
                  "25 cây",
                  "26 cây"
                ],
                "correctIndex": 2,
                "hint": "Nhiều hơn 9 cây nên ta lấy 16 + 9.",
                "explanation": "16 + 9 = 25. Tổ 2 trồng được 25 cây hoa."
              },
              {
                "id": "toan-2-07-nhieu-hon-it-hon-q4",
                "type": "multiple-choice",
                "prompt": "Mẹ 34 tuổi, con ít hơn mẹ 26 tuổi. Hỏi con bao nhiêu tuổi?",
                "visual": "👩 34 − 26 = ?",
                "options": [
                  "8 tuổi",
                  "7 tuổi",
                  "9 tuổi",
                  "18 tuổi"
                ],
                "correctIndex": 0,
                "hint": "Con ít tuổi hơn mẹ nên lấy 34 − 26.",
                "explanation": "34 − 26 = 8. Con 8 tuổi."
              },
              {
                "id": "toan-2-07-nhieu-hon-it-hon-q5",
                "type": "multiple-choice",
                "prompt": "Hộp đỏ có 19 viên bi, hộp xanh có nhiều hơn hộp đỏ 11 viên bi. Hỏi hộp xanh có bao nhiêu viên bi?",
                "visual": "🔴 19 + 11 = ?",
                "options": [
                  "29 viên",
                  "20 viên",
                  "31 viên",
                  "30 viên"
                ],
                "correctIndex": 3,
                "hint": "Hộp xanh nhiều hơn nên lấy 19 + 11.",
                "explanation": "19 + 11 = 30. Hộp xanh có 30 viên bi."
              }
            ]
          },
          {
            "id": "toan-2-08-bang-nhan-2",
            "lessonNo": 8,
            "title": "Làm quen phép nhân & Bảng nhân 2",
            "icon": "✖️",
            "description": "Hiểu ý nghĩa phép nhân và thuộc lòng bảng nhân 2!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>✖️ 8. Phép nhân là tổng các số hạng bằng nhau</h3>\n  <p>Khi cộng nhiều số giống nhau, ta viết gọn thành <strong>phép nhân</strong> (dấu ×).</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🍒🍒 + 🍒🍒 + 🍒🍒 = 2 + 2 + 2 = 6</div>\n    <div>2 được lấy 3 lần → viết là: <strong>2 × 3 = 6</strong></div>\n  </div>\n  <ul>\n    <li>Trong 2 × 3 = 6: 2 và 3 là <strong>thừa số</strong>, 6 là <strong>tích</strong></li>\n    <li>2 × 1 = 2 | 2 × 2 = 4 | 2 × 3 = 6 | 2 × 4 = 8 | 2 × 5 = 10</li>\n    <li>2 × 6 = 12 | 2 × 7 = 14 | 2 × 8 = 16 | 2 × 9 = 18 | 2 × 10 = 20</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Bảng nhân 2 chính là đếm cách 2: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20!\n  </div>\n</div>\n",
            "visualAid": "🍒🍒 × 3 đĩa = 6 quả (2 × 3 = 6)",
            "questions": [
              {
                "id": "toan-2-08-bang-nhan-2-q1",
                "type": "multiple-choice",
                "prompt": "Tổng 2 + 2 + 2 + 2 được viết thành phép nhân nào?",
                "visual": "2 + 2 + 2 + 2 = ?",
                "options": [
                  "2 × 3",
                  "2 × 4",
                  "4 × 4",
                  "2 + 4"
                ],
                "correctIndex": 1,
                "hint": "Số 2 được lặp lại 4 lần.",
                "explanation": "Số 2 được lấy 4 lần nên viết là 2 × 4 = 8."
              },
              {
                "id": "toan-2-08-bang-nhan-2-q2",
                "type": "multiple-choice",
                "prompt": "Tính: 2 × 6 = ?",
                "visual": "👟×2 × 6 đôi = ?",
                "options": [
                  "10",
                  "14",
                  "12",
                  "8"
                ],
                "correctIndex": 2,
                "hint": "Đếm thêm 2 sáu lần: 2, 4, 6, 8, 10, 12.",
                "explanation": "2 × 6 = 12."
              },
              {
                "id": "toan-2-08-bang-nhan-2-q3",
                "type": "multiple-choice",
                "prompt": "Mỗi con gà có 2 chân 🐥. Hỏi 7 con gà có tất cả bao nhiêu chân?",
                "visual": "🐥×7 (mỗi con 2 chân)",
                "options": [
                  "14 chân",
                  "12 chân",
                  "16 chân",
                  "9 chân"
                ],
                "correctIndex": 0,
                "hint": "Lấy 2 chân nhân với 7 con gà.",
                "explanation": "2 × 7 = 14. Vậy 7 con gà có 14 chân."
              },
              {
                "id": "toan-2-08-bang-nhan-2-q4",
                "type": "multiple-choice",
                "prompt": "Trong phép nhân 2 × 8 = 16, số 16 được gọi là gì?",
                "visual": "2 × 8 = 16",
                "options": [
                  "Tổng",
                  "Thừa số",
                  "Hiệu",
                  "Tích"
                ],
                "correctIndex": 3,
                "hint": "Kết quả của phép nhân có tên riêng.",
                "explanation": "Kết quả của phép nhân gọi là tích. Vậy 16 là tích."
              },
              {
                "id": "toan-2-08-bang-nhan-2-q5",
                "type": "multiple-choice",
                "prompt": "Tính: 2 × 9 = ?",
                "visual": "2 × 9 = ?",
                "options": [
                  "16",
                  "18",
                  "20",
                  "19"
                ],
                "correctIndex": 1,
                "hint": "2 × 10 = 20, bớt đi 2 được 18.",
                "explanation": "2 × 9 = 18."
              }
            ]
          },
          {
            "id": "toan-2-09-bang-nhan-5",
            "lessonNo": 9,
            "title": "Bảng nhân 5",
            "icon": "🖐️",
            "description": "Học bảng nhân 5 thật dễ qua các ngón tay trên bàn tay!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🖐️ 9. Bảng nhân 5</h3>\n  <p>Mỗi bàn tay có 5 ngón tay. Đếm thêm 5 giúp bé thuộc ngay bảng nhân 5!</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🖐️🖐️🖐️ = 5 + 5 + 5 = 15 → <strong>5 × 3 = 15</strong></div>\n    <div>🖐️×6 bàn tay = <strong>5 × 6 = 30</strong></div>\n  </div>\n  <ul>\n    <li>5 × 1 = 5 | 5 × 2 = 10 | 5 × 3 = 15 | 5 × 4 = 20 | 5 × 5 = 25</li>\n    <li>5 × 6 = 30 | 5 × 7 = 35 | 5 × 8 = 40 | 5 × 9 = 45 | 5 × 10 = 50</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Tích trong bảng nhân 5 luôn tận cùng bằng chữ số 0 hoặc 5!\n  </div>\n</div>\n",
            "visualAid": "🖐️ × 4 bàn tay = 20 ngón tay (5 × 4 = 20)",
            "questions": [
              {
                "id": "toan-2-09-bang-nhan-5-q1",
                "type": "multiple-choice",
                "prompt": "Tính: 5 × 4 = ?",
                "visual": "🖐️🖐️🖐️🖐️ = ?",
                "options": [
                  "15",
                  "20",
                  "25",
                  "10"
                ],
                "correctIndex": 1,
                "hint": "Đếm thêm 5 bốn lần: 5, 10, 15, 20.",
                "explanation": "5 × 4 = 20."
              },
              {
                "id": "toan-2-09-bang-nhan-5-q2",
                "type": "multiple-choice",
                "prompt": "Tính: 5 × 7 = ?",
                "visual": "5 × 7 = ?",
                "options": [
                  "30",
                  "40",
                  "35",
                  "25"
                ],
                "correctIndex": 2,
                "hint": "5 × 6 = 30, thêm 5 nữa là 35.",
                "explanation": "5 × 7 = 35."
              },
              {
                "id": "toan-2-09-bang-nhan-5-q3",
                "type": "multiple-choice",
                "prompt": "Mỗi bông hoa mai có 5 cánh 🌼. Hỏi 6 bông hoa mai như thế có bao nhiêu cánh?",
                "visual": "🌼×6 (mỗi bông 5 cánh)",
                "options": [
                  "30 cánh",
                  "25 cánh",
                  "35 cánh",
                  "11 cánh"
                ],
                "correctIndex": 0,
                "hint": "Lấy 5 cánh nhân với 6 bông hoa.",
                "explanation": "5 × 6 = 30. Có tất cả 30 cánh hoa."
              },
              {
                "id": "toan-2-09-bang-nhan-5-q4",
                "type": "multiple-choice",
                "prompt": "Tính: 5 × 9 = ?",
                "visual": "5 × 9 = ?",
                "options": [
                  "40",
                  "50",
                  "35",
                  "45"
                ],
                "correctIndex": 3,
                "hint": "5 × 10 = 50, bớt đi 5 được 45.",
                "explanation": "5 × 9 = 45."
              },
              {
                "id": "toan-2-09-bang-nhan-5-q5",
                "type": "multiple-choice",
                "prompt": "Số nào thích hợp điền vào chỗ chấm: 5 × ... = 25?",
                "visual": "5 × ❓ = 25",
                "options": [
                  "4",
                  "5",
                  "6",
                  "3"
                ],
                "correctIndex": 1,
                "hint": "Đếm 5, 10, 15, 20, 25 xem có mấy lần số 5.",
                "explanation": "5 × 5 = 25. Số cần điền là 5."
              }
            ]
          },
          {
            "id": "toan-2-10-bang-chia-2",
            "lessonNo": 10,
            "title": "Làm quen phép chia & Bảng chia 2",
            "icon": "➗",
            "description": "Chia đều thành 2 phần bằng nhau và học bảng chia 2!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>➗ 10. Phép chia và Bảng chia 2</h3>\n  <p>Phép chia (dấu :) dùng để chia đều thành các phần bằng nhau, là phép tính ngược của phép nhân.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🍪×6 chia đều vào 2 đĩa → mỗi đĩa có <strong>6 : 2 = 3</strong> chiếc bánh</div>\n    <div>Vì 2 × 3 = 6 nên <strong>6 : 2 = 3</strong></div>\n  </div>\n  <ul>\n    <li>Trong 6 : 2 = 3: 6 là <strong>số bị chia</strong>, 2 là <strong>số chia</strong>, 3 là <strong>thương</strong></li>\n    <li>2 : 2 = 1 | 4 : 2 = 2 | 6 : 2 = 3 | 8 : 2 = 4 | 10 : 2 = 5</li>\n    <li>12 : 2 = 6 | 14 : 2 = 7 | 16 : 2 = 8 | 18 : 2 = 9 | 20 : 2 = 10</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Muốn tính a : 2, hãy nhớ xem 2 nhân mấy bằng a!\n  </div>\n</div>\n",
            "visualAid": "🍪🍪🍪 | 🍪🍪🍪 → 6 : 2 = 3",
            "questions": [
              {
                "id": "toan-2-10-bang-chia-2-q1",
                "type": "multiple-choice",
                "prompt": "Tính: 10 : 2 = ?",
                "visual": "🍎×10 chia đều cho 2 giỏ",
                "options": [
                  "4",
                  "5",
                  "6",
                  "8"
                ],
                "correctIndex": 1,
                "hint": "2 nhân mấy bằng 10?",
                "explanation": "Vì 2 × 5 = 10 nên 10 : 2 = 5."
              },
              {
                "id": "toan-2-10-bang-chia-2-q2",
                "type": "multiple-choice",
                "prompt": "Tính: 16 : 2 = ?",
                "visual": "16 : 2 = ?",
                "options": [
                  "8",
                  "7",
                  "9",
                  "6"
                ],
                "correctIndex": 0,
                "hint": "2 × 8 = 16.",
                "explanation": "16 : 2 = 8."
              },
              {
                "id": "toan-2-10-bang-chia-2-q3",
                "type": "multiple-choice",
                "prompt": "Mẹ có 14 cái kẹo 🍬, mẹ chia đều cho 2 anh em. Hỏi mỗi người được mấy cái kẹo?",
                "visual": "🍬×14 : 2 = ?",
                "options": [
                  "6 cái",
                  "8 cái",
                  "7 cái",
                  "12 cái"
                ],
                "correctIndex": 2,
                "hint": "Lấy 14 chia cho 2.",
                "explanation": "14 : 2 = 7. Mỗi người được 7 cái kẹo."
              },
              {
                "id": "toan-2-10-bang-chia-2-q4",
                "type": "multiple-choice",
                "prompt": "Trong phép chia 18 : 2 = 9, số 9 được gọi là gì?",
                "visual": "18 : 2 = 9",
                "options": [
                  "Số bị chia",
                  "Số chia",
                  "Tích",
                  "Thương"
                ],
                "correctIndex": 3,
                "hint": "Kết quả của phép chia gọi là gì nhỉ?",
                "explanation": "Kết quả của phép chia gọi là thương. Vậy 9 là thương."
              },
              {
                "id": "toan-2-10-bang-chia-2-q5",
                "type": "multiple-choice",
                "prompt": "Tính: 20 : 2 = ?",
                "visual": "20 : 2 = ?",
                "options": [
                  "10",
                  "9",
                  "12",
                  "5"
                ],
                "correctIndex": 0,
                "hint": "2 × 10 = 20.",
                "explanation": "20 : 2 = 10."
              }
            ]
          },
          {
            "id": "toan-2-11-bang-chia-5",
            "lessonNo": 11,
            "title": "Bảng chia 5",
            "icon": "⭐",
            "description": "Dùng bảng nhân 5 để tính nhanh các phép tính trong bảng chia 5!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>⭐ 11. Bảng chia 5</h3>\n  <p>Từ bảng nhân 5, ta suy ra ngay bảng chia 5: nếu 5 × 4 = 20 thì <strong>20 : 5 = 4</strong>.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>⭐×15 ngôi sao chia đều cho 5 bạn → mỗi bạn có <strong>15 : 5 = 3</strong> ngôi sao</div>\n  </div>\n  <ul>\n    <li>5 : 5 = 1 | 10 : 5 = 2 | 15 : 5 = 3 | 20 : 5 = 4 | 25 : 5 = 5</li>\n    <li>30 : 5 = 6 | 35 : 5 = 7 | 40 : 5 = 8 | 45 : 5 = 9 | 50 : 5 = 10</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Nhẩm 5 nhân mấy bằng số bị chia là ra ngay kết quả!\n  </div>\n</div>\n",
            "visualAid": "⭐⭐⭐ × 5 nhóm = 15 → 15 : 5 = 3",
            "questions": [
              {
                "id": "toan-2-11-bang-chia-5-q1",
                "type": "multiple-choice",
                "prompt": "Tính: 20 : 5 = ?",
                "visual": "20 : 5 = ?",
                "options": [
                  "3",
                  "4",
                  "5",
                  "6"
                ],
                "correctIndex": 1,
                "hint": "5 nhân mấy bằng 20?",
                "explanation": "Vì 5 × 4 = 20 nên 20 : 5 = 4."
              },
              {
                "id": "toan-2-11-bang-chia-5-q2",
                "type": "multiple-choice",
                "prompt": "Tính: 35 : 5 = ?",
                "visual": "35 : 5 = ?",
                "options": [
                  "6",
                  "8",
                  "7",
                  "5"
                ],
                "correctIndex": 2,
                "hint": "5 × 7 = 35.",
                "explanation": "35 : 5 = 7."
              },
              {
                "id": "toan-2-11-bang-chia-5-q3",
                "type": "multiple-choice",
                "prompt": "Cô giáo có 25 quyển truyện 📚, chia đều cho 5 tổ. Hỏi mỗi tổ được mấy quyển truyện?",
                "visual": "📚×25 : 5 tổ = ?",
                "options": [
                  "5 quyển",
                  "4 quyển",
                  "6 quyển",
                  "20 quyển"
                ],
                "correctIndex": 0,
                "hint": "Lấy 25 chia cho 5.",
                "explanation": "25 : 5 = 5. Mỗi tổ được 5 quyển truyện."
              },
              {
                "id": "toan-2-11-bang-chia-5-q4",
                "type": "multiple-choice",
                "prompt": "Tính: 45 : 5 = ?",
                "visual": "45 : 5 = ?",
                "options": [
                  "7",
                  "8",
                  "10",
                  "9"
                ],
                "correctIndex": 3,
                "hint": "5 × 9 = 45.",
                "explanation": "45 : 5 = 9."
              },
              {
                "id": "toan-2-11-bang-chia-5-q5",
                "type": "multiple-choice",
                "prompt": "Có 30 quả cam xếp đều vào các túi, mỗi túi 5 quả. Hỏi xếp được mấy túi cam?",
                "visual": "🍊×30 : 5 quả/túi = ?",
                "options": [
                  "5 túi",
                  "6 túi",
                  "7 túi",
                  "8 túi"
                ],
                "correctIndex": 1,
                "hint": "Lấy 30 : 5.",
                "explanation": "30 : 5 = 6. Xếp được 6 túi cam."
              }
            ]
          },
          {
            "id": "toan-2-12-so-den-1000",
            "lessonNo": 12,
            "title": "Các số tròn trăm & Các số đến 1000",
            "icon": "💯",
            "description": "Đọc, viết các số có ba chữ số từ 100 đến 1000!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>💯 12. Số có ba chữ số: Trăm - Chục - Đơn vị</h3>\n  <p>10 chục gộp lại thành <strong>1 trăm (100)</strong>. 10 trăm gộp lại thành <strong>1 nghìn (1000)</strong>.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>📦×3 trăm + 🔟×4 chục + 🍎×5 đơn vị = <strong>345</strong> (Ba trăm bốn mươi lăm)</div>\n  </div>\n  <ul>\n    <li>Các số tròn trăm: 100, 200, 300, 400, 500, 600, 700, 800, 900</li>\n    <li>Số có 3 chữ số gồm: hàng trăm, hàng chục, hàng đơn vị</li>\n    <li>10 trăm = 1000 (Một nghìn)</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Đọc từ trái sang phải: trăm trước, chục giữa, đơn vị cuối!\n  </div>\n</div>\n",
            "visualAid": "📦📦📦 (3 trăm) + 🔟🔟 (2 chục) + 🍎×6 = 326",
            "questions": [
              {
                "id": "toan-2-12-so-den-1000-q1",
                "type": "multiple-choice",
                "prompt": "Số gồm 4 trăm, 5 chục và 2 đơn vị được viết là:",
                "visual": "4 trăm + 5 chục + 2 đơn vị",
                "options": [
                  "425",
                  "542",
                  "452",
                  "254"
                ],
                "correctIndex": 2,
                "hint": "Viết theo thứ tự: trăm, chục, đơn vị.",
                "explanation": "4 trăm, 5 chục, 2 đơn vị viết là 452."
              },
              {
                "id": "toan-2-12-so-den-1000-q2",
                "type": "multiple-choice",
                "prompt": "Số \"Bảy trăm linh tám\" được viết là số nào?",
                "visual": "7 trăm + 0 chục + 8 đơn vị",
                "options": [
                  "780",
                  "708",
                  "78",
                  "807"
                ],
                "correctIndex": 1,
                "hint": "Chữ \"linh\" nghĩa là hàng chục bằng 0.",
                "explanation": "Bảy trăm linh tám viết là 708."
              },
              {
                "id": "toan-2-12-so-den-1000-q3",
                "type": "multiple-choice",
                "prompt": "10 trăm bằng bao nhiêu?",
                "visual": "💯×10 = ?",
                "options": [
                  "100",
                  "1000",
                  "10",
                  "900"
                ],
                "correctIndex": 1,
                "hint": "10 tờ giấy 100 gộp lại thành 1 nghìn.",
                "explanation": "10 trăm = 1000 (một nghìn)."
              },
              {
                "id": "toan-2-12-so-den-1000-q4",
                "type": "multiple-choice",
                "prompt": "Trong số 639, chữ số 6 ở hàng nào?",
                "visual": "6️⃣ 3️⃣ 9️⃣",
                "options": [
                  "Hàng trăm",
                  "Hàng chục",
                  "Hàng đơn vị",
                  "Hàng nghìn"
                ],
                "correctIndex": 0,
                "hint": "Chữ số đứng đầu bên trái của số có 3 chữ số là hàng trăm.",
                "explanation": "Trong số 639, chữ số 6 ở hàng trăm."
              },
              {
                "id": "toan-2-12-so-den-1000-q5",
                "type": "multiple-choice",
                "prompt": "Số tròn trăm liền sau của 500 là số nào?",
                "visual": "400 ➜ 500 ➜ ❓",
                "options": [
                  "501",
                  "510",
                  "400",
                  "600"
                ],
                "correctIndex": 3,
                "hint": "Đếm theo trăm: 400, 500, rồi đến mấy trăm?",
                "explanation": "Số tròn trăm liền sau của 500 là 600."
              }
            ]
          },
          {
            "id": "toan-2-13-so-sanh-3-chu-so",
            "lessonNo": 13,
            "title": "So sánh các số có ba chữ số",
            "icon": "🐊",
            "description": "So sánh hàng trăm, hàng chục, hàng đơn vị để biết số nào lớn hơn!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🐊 13. Cách so sánh hai số có ba chữ số</h3>\n  <p>Ta so sánh từ hàng lớn nhất là <strong>hàng trăm</strong> trước, rồi đến hàng chục, cuối cùng là hàng đơn vị.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>542 &gt; 389 (vì 5 trăm &gt; 3 trăm)</div>\n    <div>472 &lt; 478 (hàng trăm cùng là 4, hàng chục cùng là 7, mà 2 &lt; 8)</div>\n  </div>\n  <ul>\n    <li>Số nào có nhiều chữ số hơn thì lớn hơn (1000 &gt; 999)</li>\n    <li>So sánh hàng trăm → nếu bằng nhau thì so sánh hàng chục → rồi đến hàng đơn vị</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Miệng cá sấu luôn há về phía số lớn hơn!\n  </div>\n</div>\n",
            "visualAid": "542 🐊 > 389 (vì 5 trăm > 3 trăm)",
            "questions": [
              {
                "id": "toan-2-13-so-sanh-3-chu-so-q1",
                "type": "multiple-choice",
                "prompt": "Điền dấu thích hợp vào chỗ chấm: 625 ... 589",
                "visual": "625  ❓  589",
                "options": [
                  ">",
                  "<",
                  "=",
                  "+"
                ],
                "correctIndex": 0,
                "hint": "So sánh chữ số hàng trăm: 6 trăm và 5 trăm.",
                "explanation": "Vì 6 trăm > 5 trăm nên 625 > 589."
              },
              {
                "id": "toan-2-13-so-sanh-3-chu-so-q2",
                "type": "multiple-choice",
                "prompt": "Điền dấu thích hợp vào chỗ chấm: 347 ... 374",
                "visual": "347  ❓  374",
                "options": [
                  ">",
                  "<",
                  "=",
                  "−"
                ],
                "correctIndex": 1,
                "hint": "Hàng trăm đều là 3, hãy so sánh hàng chục: 4 chục và 7 chục.",
                "explanation": "Hàng trăm bằng nhau, 4 chục < 7 chục nên 347 < 374."
              },
              {
                "id": "toan-2-13-so-sanh-3-chu-so-q3",
                "type": "multiple-choice",
                "prompt": "Trong các số 418, 705, 699, 750, số nào LỚN NHẤT?",
                "visual": "🎈418  🎈705  🎈699  🎈750",
                "options": [
                  "699",
                  "705",
                  "750",
                  "418"
                ],
                "correctIndex": 2,
                "hint": "Hai số có hàng trăm là 7 là 705 và 750. So sánh hàng chục của chúng!",
                "explanation": "750 có 7 trăm 5 chục, lớn hơn 705 (7 trăm 0 chục). Vậy 750 lớn nhất."
              },
              {
                "id": "toan-2-13-so-sanh-3-chu-so-q4",
                "type": "multiple-choice",
                "prompt": "Trong các số 320, 203, 230, 302, số nào BÉ NHẤT?",
                "visual": "⭐320  ⭐203  ⭐230  ⭐302",
                "options": [
                  "203",
                  "230",
                  "302",
                  "320"
                ],
                "correctIndex": 0,
                "hint": "Xét hai số có 2 trăm là 203 và 230.",
                "explanation": "203 có 2 trăm 0 chục, bé hơn 230. Vậy 203 là số bé nhất."
              },
              {
                "id": "toan-2-13-so-sanh-3-chu-so-q5",
                "type": "multiple-choice",
                "prompt": "Số lớn nhất có ba chữ số là số nào?",
                "visual": "👑 ? ? ?",
                "options": [
                  "900",
                  "990",
                  "100",
                  "999"
                ],
                "correctIndex": 3,
                "hint": "Cả ba hàng trăm, chục, đơn vị đều là chữ số lớn nhất (9).",
                "explanation": "Số lớn nhất có ba chữ số là 999."
              }
            ]
          },
          {
            "id": "toan-2-14-cong-tru-1000",
            "lessonNo": 14,
            "title": "Cộng, trừ không nhớ trong phạm vi 1000",
            "icon": "🧮",
            "description": "Cộng và trừ các số có ba chữ số không nhớ thật chính xác!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🧮 14. Cộng, trừ số có ba chữ số (không nhớ)</h3>\n  <p>Đặt tính thẳng cột: đơn vị thẳng đơn vị, chục thẳng chục, trăm thẳng trăm, rồi tính từ phải sang trái.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>234 + 152: 4+2=6, 3+5=8, 2+1=3 → <strong>386</strong></div>\n    <div>578 − 243: 8−3=5, 7−4=3, 5−2=3 → <strong>335</strong></div>\n  </div>\n  <ul>\n    <li>Luôn tính từ hàng đơn vị → hàng chục → hàng trăm</li>\n    <li>Với số tròn trăm: 300 + 400 = 700, 900 − 500 = 400</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Thẳng cột từ phải sang trái thì phép tính nào cũng đúng!\n  </div>\n</div>\n",
            "visualAid": "234 + 152 = 386 | 578 − 243 = 335",
            "questions": [
              {
                "id": "toan-2-14-cong-tru-1000-q1",
                "type": "multiple-choice",
                "prompt": "Tính: 300 + 500 = ?",
                "visual": "📦×300 + 📦×500 = ?",
                "options": [
                  "700",
                  "800",
                  "900",
                  "200"
                ],
                "correctIndex": 1,
                "hint": "3 trăm cộng 5 trăm bằng 8 trăm.",
                "explanation": "300 + 500 = 800."
              },
              {
                "id": "toan-2-14-cong-tru-1000-q2",
                "type": "multiple-choice",
                "prompt": "Tính: 425 + 163 = ?",
                "visual": "425 + 163 = ?",
                "options": [
                  "588",
                  "578",
                  "589",
                  "488"
                ],
                "correctIndex": 0,
                "hint": "5 + 3 = 8; 2 + 6 = 8; 4 + 1 = 5.",
                "explanation": "425 + 163 = 588."
              },
              {
                "id": "toan-2-14-cong-tru-1000-q3",
                "type": "multiple-choice",
                "prompt": "Tính: 687 − 352 = ?",
                "visual": "687 − 352 = ?",
                "options": [
                  "325",
                  "339",
                  "335",
                  "235"
                ],
                "correctIndex": 2,
                "hint": "7 − 2 = 5; 8 − 5 = 3; 6 − 3 = 3.",
                "explanation": "687 − 352 = 335."
              },
              {
                "id": "toan-2-14-cong-tru-1000-q4",
                "type": "multiple-choice",
                "prompt": "Trường Tiểu học Hoa Mai có 312 học sinh khối 1 và 245 học sinh khối 2. Hỏi cả hai khối có bao nhiêu học sinh?",
                "visual": "🎒 312 + 245 = ?",
                "options": [
                  "547 học sinh",
                  "557 học sinh",
                  "567 học sinh",
                  "457 học sinh"
                ],
                "correctIndex": 1,
                "hint": "Cộng từng hàng: 2+5=7, 1+4=5, 3+2=5.",
                "explanation": "312 + 245 = 557. Cả hai khối có 557 học sinh."
              },
              {
                "id": "toan-2-14-cong-tru-1000-q5",
                "type": "multiple-choice",
                "prompt": "Tính: 900 − 400 = ?",
                "visual": "900 − 400 = ?",
                "options": [
                  "300",
                  "600",
                  "400",
                  "500"
                ],
                "correctIndex": 3,
                "hint": "9 trăm trừ 4 trăm còn 5 trăm.",
                "explanation": "900 − 400 = 500."
              }
            ]
          },
          {
            "id": "toan-2-15-don-vi-do-dai",
            "lessonNo": 15,
            "title": "Đơn vị đo độ dài: dm, m, km",
            "icon": "📐",
            "description": "Làm quen đề-xi-mét (dm), mét (m) và ki-lô-mét (km)!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>📐 15. Các đơn vị đo độ dài</h3>\n  <p>Ngoài xăng-ti-mét (cm), ta còn dùng <strong>đề-xi-mét (dm)</strong>, <strong>mét (m)</strong> và <strong>ki-lô-mét (km)</strong> để đo quãng đường dài.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>📏 1 dm = 10 cm (bằng khoảng một gang tay bé)</div>\n    <div>🚪 1 m = 10 dm = 100 cm | 🛣️ 1 km = 1000 m</div>\n  </div>\n  <ul>\n    <li><strong>1 dm = 10 cm</strong></li>\n    <li><strong>1 m = 10 dm = 100 cm</strong></li>\n    <li><strong>1 km = 1000 m</strong> (dùng đo quãng đường giữa các thành phố)</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> cm đo bút chì, m đo chiều dài lớp học, km đo đường ô tô chạy!\n  </div>\n</div>\n",
            "visualAid": "1 m = 10 dm = 100 cm | 1 km = 1000 m",
            "questions": [
              {
                "id": "toan-2-15-don-vi-do-dai-q1",
                "type": "multiple-choice",
                "prompt": "1 dm bằng bao nhiêu cm?",
                "visual": "📏 1 dm = ? cm",
                "options": [
                  "10 cm",
                  "100 cm",
                  "1 cm",
                  "50 cm"
                ],
                "correctIndex": 0,
                "hint": "1 đề-xi-mét gồm 10 xăng-ti-mét.",
                "explanation": "1 dm = 10 cm."
              },
              {
                "id": "toan-2-15-don-vi-do-dai-q2",
                "type": "multiple-choice",
                "prompt": "1 m bằng bao nhiêu cm?",
                "visual": "📏 1 m = ? cm",
                "options": [
                  "10 cm",
                  "100 cm",
                  "1000 cm",
                  "50 cm"
                ],
                "correctIndex": 1,
                "hint": "Một thước mét chia thành 100 vạch xăng-ti-mét.",
                "explanation": "1 m = 100 cm."
              },
              {
                "id": "toan-2-15-don-vi-do-dai-q3",
                "type": "multiple-choice",
                "prompt": "1 km bằng bao nhiêu mét?",
                "visual": "🛣️ 1 km = ? m",
                "options": [
                  "10 m",
                  "100 m",
                  "1000 m",
                  "500 m"
                ],
                "correctIndex": 2,
                "hint": "Chữ \"ki-lô\" có nghĩa là 1000.",
                "explanation": "1 km = 1000 m."
              },
              {
                "id": "toan-2-15-don-vi-do-dai-q4",
                "type": "multiple-choice",
                "prompt": "Đơn vị nào thích hợp nhất để đo quãng đường từ Hà Nội đến Hải Phòng?",
                "visual": "🚌 Hà Nội ➜ Hải Phòng (120 ...)",
                "options": [
                  "cm",
                  "dm",
                  "m",
                  "km"
                ],
                "correctIndex": 3,
                "hint": "Quãng đường giữa hai thành phố rất xa.",
                "explanation": "Quãng đường dài giữa hai thành phố đo bằng ki-lô-mét (km)."
              },
              {
                "id": "toan-2-15-don-vi-do-dai-q5",
                "type": "multiple-choice",
                "prompt": "3 dm + 5 dm = ?",
                "visual": "3 dm + 5 dm = ?",
                "options": [
                  "7 dm",
                  "8 dm",
                  "9 dm",
                  "8 cm"
                ],
                "correctIndex": 1,
                "hint": "3 + 5 = 8, giữ nguyên đơn vị dm.",
                "explanation": "3 dm + 5 dm = 8 dm."
              }
            ]
          },
          {
            "id": "toan-2-16-kg-va-lit",
            "lessonNo": 16,
            "title": "Đơn vị đo khối lượng (kg) & dung tích (lít)",
            "icon": "⚖️",
            "description": "Cân nặng bao nhiêu ki-lô-gam (kg) và đong bao nhiêu lít (l)!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>⚖️ 16. Ki-lô-gam (kg) và Lít (l)</h3>\n  <p>Ta dùng <strong>ki-lô-gam (kg)</strong> để đo vật nặng hay nhẹ, và dùng <strong>lít (l)</strong> để đo lượng chất lỏng như nước, sữa, dầu ăn.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🍉 Quả dưa hấu cân nặng <strong>3 kg</strong></div>\n    <div>🥛 Bình nước đựng được <strong>2 l</strong> nước</div>\n  </div>\n  <ul>\n    <li><strong>kg</strong> là viết tắt của ki-lô-gam (đo khối lượng)</li>\n    <li><strong>l</strong> là viết tắt của lít (đo dung tích chất lỏng)</li>\n    <li>Khi cộng trừ các số đo, nhớ viết kèm tên đơn vị!</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Cân gạo, cân hoa quả dùng kg; đong nước, đong sữa dùng lít!\n  </div>\n</div>\n",
            "visualAid": "🍉 3 kg + 🎃 2 kg = 5 kg | 🥛 2 l + 3 l = 5 l",
            "questions": [
              {
                "id": "toan-2-16-kg-va-lit-q1",
                "type": "multiple-choice",
                "prompt": "Đơn vị ki-lô-gam được viết tắt là gì?",
                "visual": "⚖️ Ki-lô-gam ➜ ?",
                "options": [
                  "km",
                  "kg",
                  "cm",
                  "dm"
                ],
                "correctIndex": 1,
                "hint": "Chữ k và chữ g.",
                "explanation": "Ki-lô-gam viết tắt là kg."
              },
              {
                "id": "toan-2-16-kg-va-lit-q2",
                "type": "multiple-choice",
                "prompt": "Mẹ mua 5 kg gạo nếp và 10 kg gạo tẻ. Hỏi mẹ mua tất cả bao nhiêu ki-lô-gam gạo?",
                "visual": "🌾 5 kg + 10 kg = ?",
                "options": [
                  "15 kg",
                  "5 kg",
                  "14 kg",
                  "15 l"
                ],
                "correctIndex": 0,
                "hint": "Lấy 5 + 10 và giữ đơn vị kg.",
                "explanation": "5 kg + 10 kg = 15 kg."
              },
              {
                "id": "toan-2-16-kg-va-lit-q3",
                "type": "multiple-choice",
                "prompt": "Để đo lượng nước trong một cái xô hoặc bình nước, người ta dùng đơn vị nào?",
                "visual": "🪣💧 Đo lượng nước bằng...",
                "options": [
                  "Ki-lô-gam (kg)",
                  "Mét (m)",
                  "Lít (l)",
                  "Xăng-ti-mét (cm)"
                ],
                "correctIndex": 2,
                "hint": "Chất lỏng như nước, sữa đo bằng đơn vị nào?",
                "explanation": "Lượng nước (dung tích) được đo bằng đơn vị lít (l)."
              },
              {
                "id": "toan-2-16-kg-va-lit-q4",
                "type": "multiple-choice",
                "prompt": "Can to đựng 18 l dầu, đã rót ra 6 l dầu. Hỏi trong can còn lại bao nhiêu lít dầu?",
                "visual": "🛢️ 18 l − 6 l = ?",
                "options": [
                  "24 l",
                  "11 l",
                  "13 l",
                  "12 l"
                ],
                "correctIndex": 3,
                "hint": "Lấy 18 − 6.",
                "explanation": "18 l − 6 l = 12 l. Trong can còn 12 lít dầu."
              },
              {
                "id": "toan-2-16-kg-va-lit-q5",
                "type": "multiple-choice",
                "prompt": "Con gà cân nặng 2 kg, con chó cân nặng hơn con gà 5 kg. Hỏi con chó cân nặng bao nhiêu ki-lô-gam?",
                "visual": "🐓 2 kg | 🐕 = 2 kg + 5 kg",
                "options": [
                  "3 kg",
                  "7 kg",
                  "6 kg",
                  "8 kg"
                ],
                "correctIndex": 1,
                "hint": "Nặng hơn 5 kg nên lấy 2 + 5.",
                "explanation": "2 + 5 = 7. Con chó cân nặng 7 kg."
              }
            ]
          },
          {
            "id": "toan-2-17-dong-ho-va-lich",
            "lessonNo": 17,
            "title": "Xem đồng hồ (giờ, phút) & Xem lịch ngày tháng",
            "icon": "🕒",
            "description": "Đọc giờ hơn 15 phút, 30 phút (giờ rưỡi) và xem tờ lịch!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🕒 17. Xem đồng hồ và xem lịch</h3>\n  <p>Kim ngắn chỉ <strong>giờ</strong>, kim dài chỉ <strong>phút</strong>. Mỗi số trên mặt đồng hồ cách nhau 5 phút.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🕒 Kim dài chỉ số 12 → giờ đúng (ví dụ: 8 giờ)</div>\n    <div>🕞 Kim dài chỉ số 3 → <strong>15 phút</strong> | Kim dài chỉ số 6 → <strong>30 phút (rưỡi)</strong></div>\n  </div>\n  <ul>\n    <li>1 giờ = 60 phút | 1 ngày = 24 giờ</li>\n    <li>1 tuần lễ có 7 ngày (từ Thứ Hai đến Chủ Nhật)</li>\n    <li>Xem lịch giúp ta biết ngày, tháng và thứ trong tuần</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Kim dài chỉ số 3 là 15 phút, chỉ số 6 là 30 phút (hay còn gọi là rưỡi)!\n  </div>\n</div>\n",
            "visualAid": "🕒 Số 12 = 0 phút | Số 3 = 15 phút | Số 6 = 30 phút (rưỡi)",
            "questions": [
              {
                "id": "toan-2-17-dong-ho-va-lich-q1",
                "type": "multiple-choice",
                "prompt": "Khi kim ngắn chỉ qua số 7 một chút và kim dài chỉ đúng số 3, đồng hồ chỉ mấy giờ?",
                "visual": "🕒 Kim ngắn: 7 | Kim dài: 3",
                "options": [
                  "7 giờ 3 phút",
                  "7 giờ 15 phút",
                  "7 giờ 30 phút",
                  "3 giờ 7 phút"
                ],
                "correctIndex": 1,
                "hint": "Kim dài chỉ số 3 là 5 × 3 = 15 phút.",
                "explanation": "Kim dài chỉ số 3 ứng với 15 phút. Đồng hồ chỉ 7 giờ 15 phút."
              },
              {
                "id": "toan-2-17-dong-ho-va-lich-q2",
                "type": "multiple-choice",
                "prompt": "Khi kim dài chỉ đúng số 6 và kim ngắn ở giữa số 2 và số 3, đồng hồ chỉ mấy giờ?",
                "visual": "🕝 Kim ngắn: 2-3 | Kim dài: 6",
                "options": [
                  "2 giờ 30 phút (2 giờ rưỡi)",
                  "2 giờ 6 phút",
                  "6 giờ 2 phút",
                  "3 giờ 30 phút"
                ],
                "correctIndex": 0,
                "hint": "Kim dài ở số 6 là 30 phút (rưỡi).",
                "explanation": "Đồng hồ chỉ 2 giờ 30 phút, còn gọi là 2 giờ rưỡi."
              },
              {
                "id": "toan-2-17-dong-ho-va-lich-q3",
                "type": "multiple-choice",
                "prompt": "Một ngày có tất cả bao nhiêu giờ?",
                "visual": "🌞 + 🌙 = ? giờ",
                "options": [
                  "12 giờ",
                  "20 giờ",
                  "24 giờ",
                  "60 giờ"
                ],
                "correctIndex": 2,
                "hint": "Từ 0 giờ đêm hôm trước đến 12 giờ đêm hôm sau.",
                "explanation": "Một ngày có 24 giờ."
              },
              {
                "id": "toan-2-17-dong-ho-va-lich-q4",
                "type": "multiple-choice",
                "prompt": "Một giờ có bao nhiêu phút?",
                "visual": "⏰ 1 giờ = ? phút",
                "options": [
                  "30 phút",
                  "100 phút",
                  "24 phút",
                  "60 phút"
                ],
                "correctIndex": 3,
                "hint": "Kim phút quay hết 1 vòng mặt đồng hồ là 60 phút.",
                "explanation": "1 giờ = 60 phút."
              },
              {
                "id": "toan-2-17-dong-ho-va-lich-q5",
                "type": "multiple-choice",
                "prompt": "Nếu hôm nay là Thứ Ba ngày 10 thì ngày mai là thứ mấy, ngày bao nhiêu?",
                "visual": "📅 Hôm nay: Thứ Ba, ngày 10 ➜ Ngày mai: ?",
                "options": [
                  "Thứ Tư, ngày 11",
                  "Thứ Hai, ngày 9",
                  "Thứ Tư, ngày 12",
                  "Thứ Năm, ngày 11"
                ],
                "correctIndex": 0,
                "hint": "Sau Thứ Ba là Thứ Tư, sau ngày 10 là ngày 11.",
                "explanation": "Ngày mai là Thứ Tư, ngày 11."
              }
            ]
          },
          {
            "id": "toan-2-18-duong-gap-khuc",
            "lessonNo": 18,
            "title": "Đường thẳng - Đường gấp khúc - Độ dài đường gấp khúc",
            "icon": "〰️",
            "description": "Nhận biết đoạn thẳng, đường thẳng và tính độ dài đường gấp khúc!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>〰️ 18. Đường thẳng và Đường gấp khúc</h3>\n  <p>Đường gấp khúc gồm nhiều đoạn thẳng nối tiếp nhau. <strong>Độ dài đường gấp khúc</strong> bằng tổng độ dài các đoạn thẳng của nó.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>📐 Đường gấp khúc ABC gồm 2 đoạn: AB = 4 cm, BC = 5 cm</div>\n    <div>👉 Độ dài đường gấp khúc ABC = 4 + 5 = <strong>9 cm</strong></div>\n  </div>\n  <ul>\n    <li>Đoạn thẳng có 2 đầu mút; đường thẳng kéo dài mãi về hai phía</li>\n    <li>Ba điểm cùng nằm trên một đường thẳng gọi là <strong>3 điểm thẳng hàng</strong></li>\n    <li>Độ dài đường gấp khúc = Tổng độ dài các đoạn thẳng</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Muốn tính độ dài đường gấp khúc, ta cộng độ dài tất cả các đoạn lại!\n  </div>\n</div>\n",
            "visualAid": "A ——(4 cm)—— B ——(5 cm)—— C → Tổng = 4 + 5 = 9 cm",
            "questions": [
              {
                "id": "toan-2-18-duong-gap-khuc-q1",
                "type": "multiple-choice",
                "prompt": "Đường gấp khúc MNP gồm hai đoạn thẳng: MN = 6 cm và NP = 8 cm. Độ dài đường gấp khúc MNP là:",
                "visual": "M —(6 cm)— N —(8 cm)— P",
                "options": [
                  "12 cm",
                  "14 cm",
                  "2 cm",
                  "15 cm"
                ],
                "correctIndex": 1,
                "hint": "Cộng độ dài hai đoạn thẳng: 6 + 8.",
                "explanation": "6 + 8 = 14 (cm). Độ dài đường gấp khúc MNP là 14 cm."
              },
              {
                "id": "toan-2-18-duong-gap-khuc-q2",
                "type": "multiple-choice",
                "prompt": "Đường gấp khúc ABCD có độ dài các đoạn là: AB = 3 cm, BC = 4 cm, CD = 5 cm. Độ dài đường gấp khúc ABCD là:",
                "visual": "3 cm + 4 cm + 5 cm = ?",
                "options": [
                  "12 cm",
                  "10 cm",
                  "11 cm",
                  "13 cm"
                ],
                "correctIndex": 0,
                "hint": "Cộng cả ba đoạn: 3 + 4 + 5.",
                "explanation": "3 + 4 + 5 = 12 (cm)."
              },
              {
                "id": "toan-2-18-duong-gap-khuc-q3",
                "type": "multiple-choice",
                "prompt": "Ba điểm cùng nằm trên một đường thẳng được gọi là gì?",
                "visual": "• A ———— • B ———— • C",
                "options": [
                  "Ba điểm gấp khúc",
                  "Ba điểm tam giác",
                  "Ba điểm thẳng hàng",
                  "Ba điểm vuông góc"
                ],
                "correctIndex": 2,
                "hint": "Chúng cùng nằm trên một hàng thẳng.",
                "explanation": "Ba điểm cùng nằm trên một đường thẳng gọi là ba điểm thẳng hàng."
              },
              {
                "id": "toan-2-18-duong-gap-khuc-q4",
                "type": "multiple-choice",
                "prompt": "Một đường gấp khúc gồm 3 đoạn thẳng dài bằng nhau, mỗi đoạn dài 5 dm. Độ dài đường gấp khúc đó là:",
                "visual": "5 dm + 5 dm + 5 dm = ?",
                "options": [
                  "8 dm",
                  "10 dm",
                  "20 dm",
                  "15 dm"
                ],
                "correctIndex": 3,
                "hint": "Lấy 5 dm × 3 (hoặc 5 + 5 + 5).",
                "explanation": "5 × 3 = 15 (dm). Độ dài đường gấp khúc là 15 dm."
              },
              {
                "id": "toan-2-18-duong-gap-khuc-q5",
                "type": "multiple-choice",
                "prompt": "Hình nào có hai đầu mút cố định và đo được độ dài?",
                "visual": "A •━━━━━━━━━━• B",
                "options": [
                  "Đoạn thẳng",
                  "Đường thẳng kéo dài mãi",
                  "Điểm",
                  "Khối cầu"
                ],
                "correctIndex": 0,
                "hint": "Nó bị giới hạn bởi hai điểm ở hai đầu.",
                "explanation": "Đoạn thẳng có hai đầu mút và đo được độ dài."
              }
            ]
          },
          {
            "id": "toan-2-19-tu-giac-tru-cau",
            "lessonNo": 19,
            "title": "Hình tứ giác - Khối trụ - Khối cầu",
            "icon": "⚽",
            "description": "Nhận biết hình tứ giác 4 cạnh, khối trụ như lon sữa và khối cầu như quả bóng!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>⚽ 19. Hình tứ giác, Khối trụ và Khối cầu</h3>\n  <p>Xung quanh bé có rất nhiều hình phẳng và khối hình học thú vị!</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🟦 <strong>Hình tứ giác</strong> là hình có <strong>4 cạnh</strong> và <strong>4 đỉnh</strong> (như hình vuông, hình chữ nhật)</div>\n    <div>🥫 <strong>Khối trụ</strong>: lon sữa, khúc gỗ tròn | ⚽ <strong>Khối cầu</strong>: quả bóng, viên bi</div>\n  </div>\n  <ul>\n    <li>Hình tam giác có 3 cạnh, <strong>hình tứ giác có 4 cạnh</strong></li>\n    <li><strong>Khối trụ</strong> có 2 đáy là hình tròn phẳng, lăn được khi đặt nằm ngang</li>\n    <li><strong>Khối cầu</strong> tròn đều mọi phía, lăn được theo mọi hướng</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Tứ là bốn: tứ giác là hình có 4 cạnh! Quả bóng tròn xoe là khối cầu!\n  </div>\n</div>\n",
            "visualAid": "🟦 Tứ giác (4 cạnh) | 🥫 Khối trụ | ⚽ Khối cầu",
            "questions": [
              {
                "id": "toan-2-19-tu-giac-tru-cau-q1",
                "type": "multiple-choice",
                "prompt": "Hình tứ giác là hình có mấy cạnh và mấy đỉnh?",
                "visual": "🟦 Hình tứ giác",
                "options": [
                  "3 cạnh, 3 đỉnh",
                  "4 cạnh, 4 đỉnh",
                  "5 cạnh, 5 đỉnh",
                  "2 cạnh, 2 đỉnh"
                ],
                "correctIndex": 1,
                "hint": "\"Tứ\" có nghĩa là 4.",
                "explanation": "Hình tứ giác có 4 cạnh và 4 đỉnh."
              },
              {
                "id": "toan-2-19-tu-giac-tru-cau-q2",
                "type": "multiple-choice",
                "prompt": "Quả bóng đá và viên bi ve có dạng khối hình gì?",
                "visual": "⚽ 🔮",
                "options": [
                  "Khối cầu",
                  "Khối trụ",
                  "Khối lập phương",
                  "Khối hộp chữ nhật"
                ],
                "correctIndex": 0,
                "hint": "Hình tròn đều mọi phía, lăn được mọi hướng.",
                "explanation": "Quả bóng đá và viên bi có dạng khối cầu."
              },
              {
                "id": "toan-2-19-tu-giac-tru-cau-q3",
                "type": "multiple-choice",
                "prompt": "Lon nước ngọt, hộp sữa ông thọ và viên pin tiểu có dạng khối gì?",
                "visual": "🥫 🔋",
                "options": [
                  "Khối cầu",
                  "Khối lập phương",
                  "Khối trụ",
                  "Hình tam giác"
                ],
                "correctIndex": 2,
                "hint": "Có hai mặt đáy hình tròn phẳng và thân tròn.",
                "explanation": "Lon nước ngọt, hộp sữa, viên pin có dạng khối trụ."
              },
              {
                "id": "toan-2-19-tu-giac-tru-cau-q4",
                "type": "multiple-choice",
                "prompt": "Đồ vật nào dưới đây KHÔNG phải dạng khối cầu?",
                "visual": "⚽  🍊  📦  🏀",
                "options": [
                  "Quả bóng đá",
                  "Quả bóng rổ",
                  "Viên bi",
                  "Hộp bánh quy vuông"
                ],
                "correctIndex": 3,
                "hint": "Hộp bánh vuông có các mặt phẳng, không tròn như quả bóng.",
                "explanation": "Hộp bánh quy vuông là khối hộp, không phải khối cầu."
              },
              {
                "id": "toan-2-19-tu-giac-tru-cau-q5",
                "type": "multiple-choice",
                "prompt": "Hình vuông và hình chữ nhật có phải là hình tứ giác không?",
                "visual": "🟦 ▭ (đếm số cạnh)",
                "options": [
                  "Có, vì đều có 4 cạnh",
                  "Không, vì chỉ có 3 cạnh",
                  "Không, vì là khối cầu",
                  "Chỉ hình vuông mới là tứ giác"
                ],
                "correctIndex": 0,
                "hint": "Hãy đếm xem hình vuông và hình chữ nhật có mấy cạnh.",
                "explanation": "Cả hình vuông và hình chữ nhật đều có 4 cạnh nên đều là hình tứ giác."
              }
            ]
          },
          {
            "id": "toan-2-20-kiem-dem-on-tap",
            "lessonNo": 20,
            "title": "Thu thập, phân loại, kiểm đếm & Ôn tập Toán 2",
            "icon": "📊",
            "description": "Kiểm đếm số liệu bằng biểu đồ tranh và ôn tập kiến thức Toán lớp 2!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>📊 20. Kiểm đếm số liệu & Ôn tập tổng hợp</h3>\n  <p>Khi thu thập số liệu, ta phân loại các đồ vật theo nhóm và đếm xem mỗi nhóm có bao nhiêu.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🍎 Táo: 🍎🍎🍎🍎🍎 (5 quả)</div>\n    <div>🍊 Cam: 🍊🍊🍊 (3 quả) → Táo nhiều hơn Cam: 5 − 3 = 2 quả</div>\n  </div>\n  <ul>\n    <li>Biểu đồ tranh dùng hình vẽ/biểu tượng để thể hiện số lượng</li>\n    <li>Ôn tập Lớp 2: Cộng trừ có nhớ trong phạm vi 100, bảng nhân chia 2 và 5, các số đến 1000</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Đếm từng hàng trong biểu đồ tranh thật cẩn thận rồi mới so sánh nhé!\n  </div>\n</div>\n",
            "visualAid": "📊 🍎×5 | 🍊×3 | 🍌×4 → Tổng = 12 quả",
            "questions": [
              {
                "id": "toan-2-20-kiem-dem-on-tap-q1",
                "type": "multiple-choice",
                "prompt": "Trong giỏ hoa quả có: 🍎🍎🍎🍎🍎 (5 táo), 🍊🍊🍊 (3 cam), 🍌🍌🍌🍌 (4 chuối). Loại quả nào có nhiều nhất?",
                "visual": "🍎×5 | 🍊×3 | 🍌×4",
                "options": [
                  "Quả cam",
                  "Quả táo",
                  "Quả chuối",
                  "Bằng nhau"
                ],
                "correctIndex": 1,
                "hint": "So sánh các số 5, 3 và 4.",
                "explanation": "5 > 4 > 3 nên quả táo có nhiều nhất (5 quả)."
              },
              {
                "id": "toan-2-20-kiem-dem-on-tap-q2",
                "type": "multiple-choice",
                "prompt": "Với giỏ quả gồm 5 quả táo, 3 quả cam và 4 quả chuối, có tất cả bao nhiêu quả trong giỏ?",
                "visual": "5 + 3 + 4 = ?",
                "options": [
                  "12 quả",
                  "11 quả",
                  "10 quả",
                  "13 quả"
                ],
                "correctIndex": 0,
                "hint": "Cộng số lượng cả 3 loại quả: 5 + 3 + 4.",
                "explanation": "5 + 3 + 4 = 12. Có tất cả 12 quả."
              },
              {
                "id": "toan-2-20-kiem-dem-on-tap-q3",
                "type": "multiple-choice",
                "prompt": "Ôn tập: Tính 46 + 38 = ?",
                "visual": "46 + 38 = ?",
                "options": [
                  "74",
                  "83",
                  "84",
                  "94"
                ],
                "correctIndex": 2,
                "hint": "6 + 8 = 14 viết 4 nhớ 1; 4 + 3 + 1 = 8.",
                "explanation": "46 + 38 = 84."
              },
              {
                "id": "toan-2-20-kiem-dem-on-tap-q4",
                "type": "multiple-choice",
                "prompt": "Ôn tập: Một bàn ăn có 5 cái ghế. Hỏi 8 bàn ăn như thế có tất cả bao nhiêu cái ghế?",
                "visual": "🪑×5 × 8 bàn = ?",
                "options": [
                  "13 cái ghế",
                  "35 cái ghế",
                  "45 cái ghế",
                  "40 cái ghế"
                ],
                "correctIndex": 3,
                "hint": "Dùng bảng nhân 5: 5 × 8.",
                "explanation": "5 × 8 = 40. Có tất cả 40 cái ghế."
              },
              {
                "id": "toan-2-20-kiem-dem-on-tap-q5",
                "type": "multiple-choice",
                "prompt": "Ôn tập: Tính 650 − 230 = ?",
                "visual": "650 − 230 = ?",
                "options": [
                  "420",
                  "430",
                  "320",
                  "880"
                ],
                "correctIndex": 0,
                "hint": "0 − 0 = 0; 5 − 3 = 2; 6 − 2 = 4.",
                "explanation": "650 − 230 = 420."
              }
            ]
          }
        ]
      },
      {
        "id": "tieng-viet-2",
        "name": "Tiếng Việt",
        "icon": "📖",
        "color": "#FF9F43",
        "topics": [
          {
            "id": "tieng-viet-2-01-tu-chi-su-vat",
            "lessonNo": 21,
            "title": "Từ chỉ sự vật",
            "icon": "🐱",
            "description": "Nhận biết từ chỉ người, con vật, cây cối và đồ vật quanh em!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🐱 1. Từ chỉ sự vật là gì?</h3>\n  <p><strong>Từ chỉ sự vật</strong> là những từ dùng để gọi tên con người, đồ vật, con vật, cây cối hoặc hiện tượng tự nhiên.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>👧 Người: cô giáo, bác sĩ, học sinh, ông bà</div>\n    <div>🐶 Con vật: con mèo, chim sẻ | 🌳 Cây cối: cây bàng, hoa hồng | 🎒 Đồ vật: cặp sách, bút chì</div>\n  </div>\n  <ul>\n    <li>Từ chỉ người: bố, mẹ, thầy giáo, công nhân</li>\n    <li>Từ chỉ đồ vật: bàn, ghế, thước kẻ, quyển vở</li>\n    <li>Từ chỉ con vật & cây cối: con trâu, con ong, cây phượng, quả cam</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Hễ gọi tên một người, một con vật, một cái cây hay một đồ vật thì đó là từ chỉ sự vật!\n  </div>\n</div>\n",
            "visualAid": "👧 học sinh | 🐱 con mèo | 🌳 cây bàng | 🎒 cặp sách",
            "questions": [
              {
                "id": "tieng-viet-2-01-tu-chi-su-vat-q1",
                "type": "multiple-choice",
                "prompt": "Từ nào dưới đây là từ chỉ sự vật (chỉ đồ vật)?",
                "visual": "🎒  🏃  😊  🌺",
                "options": [
                  "Chạy nhảy",
                  "Chiếc cặp sách",
                  "Xinh đẹp",
                  "Vui vẻ"
                ],
                "correctIndex": 1,
                "hint": "Hãy tìm tên gọi của một đồ dùng học tập.",
                "explanation": "\"Chiếc cặp sách\" là từ chỉ đồ vật (từ chỉ sự vật)."
              },
              {
                "id": "tieng-viet-2-01-tu-chi-su-vat-q2",
                "type": "multiple-choice",
                "prompt": "Nhóm từ nào dưới đây gồm toàn các từ chỉ người?",
                "visual": "👩‍🏫 👨‍⚕️ 👧",
                "options": [
                  "Cô giáo, bác sĩ, học sinh",
                  "Con mèo, con chó, con gà",
                  "Bàn học, ghế gỗ, bảng đen",
                  "Cây đa, hoa sen, quả táo"
                ],
                "correctIndex": 0,
                "hint": "Tìm nhóm gọi tên các nghề nghiệp hoặc vai trò của con người.",
                "explanation": "\"Cô giáo, bác sĩ, học sinh\" đều là các từ chỉ người."
              },
              {
                "id": "tieng-viet-2-01-tu-chi-su-vat-q3",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Con mèo nằm sưởi nắng trên sân\", đâu là các từ chỉ sự vật?",
                "visual": "🐱 ☀️ 🏡",
                "options": [
                  "nằm, sưởi",
                  "Con mèo, nắng, sân",
                  "trên, nằm",
                  "sưởi, trên"
                ],
                "correctIndex": 1,
                "hint": "Tìm từ gọi tên con vật và sự vật trong câu.",
                "explanation": "\"Con mèo\", \"nắng\" và \"sân\" là các từ chỉ sự vật."
              },
              {
                "id": "tieng-viet-2-01-tu-chi-su-vat-q4",
                "type": "multiple-choice",
                "prompt": "Từ nào dưới đây là từ chỉ cây cối?",
                "visual": "🌸 🌳 🍊",
                "options": [
                  "Chăm chỉ",
                  "Đọc sách",
                  "Hoa phượng",
                  "Cái trống"
                ],
                "correctIndex": 2,
                "hint": "Loài hoa nở đỏ rực vào mùa hè ở sân trường.",
                "explanation": "\"Hoa phượng\" là từ chỉ cây cối (sự vật)."
              },
              {
                "id": "tieng-viet-2-01-tu-chi-su-vat-q5",
                "type": "multiple-choice",
                "prompt": "Từ nào KHÔNG phải là từ chỉ sự vật?",
                "visual": "🐰  📖  ✏️  🏃",
                "options": [
                  "Con thỏ",
                  "Quyển truyện",
                  "Bút mực",
                  "Chạy nhanh"
                ],
                "correctIndex": 3,
                "hint": "Ba từ đầu là con vật và đồ vật; từ còn lại chỉ hoạt động.",
                "explanation": "\"Chạy nhanh\" chỉ hoạt động, không phải từ chỉ sự vật."
              }
            ]
          },
          {
            "id": "tieng-viet-2-02-tu-chi-hoat-dong",
            "lessonNo": 22,
            "title": "Từ chỉ hoạt động & trạng thái",
            "icon": "🏃",
            "description": "Tìm các từ chỉ việc làm, hoạt động của người và con vật!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🏃 2. Từ chỉ hoạt động, trạng thái</h3>\n  <p><strong>Từ chỉ hoạt động</strong> là từ chỉ những việc mà người hoặc con vật thực hiện. <strong>Từ chỉ trạng thái</strong> chỉ cảm xúc hoặc tình trạng.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>👦 Hoạt động của bé: đọc sách, viết bài, đá bóng, quét nhà</div>\n    <div>🐦 Hoạt động của vật: chim <strong>bay</strong>, cá <strong>bơi</strong> | 😊 Trạng thái: vui vẻ, ngủ, thức</div>\n  </div>\n  <ul>\n    <li>Trả lời cho câu hỏi: <strong>Làm gì?</strong></li>\n    <li>Ví dụ ở trường: nghe giảng, phát biểu, nhảy dây</li>\n    <li>Ví dụ ở nhà: nhặt rau, tưới cây, gấp quần áo</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Hỏi \"Ai làm gì?\" — từ trả lời cho phần \"làm gì\" chính là từ chỉ hoạt động!\n  </div>\n</div>\n",
            "visualAid": "📖 đọc bài | ✍️ viết chữ | ⚽ đá bóng | 🧹 quét nhà",
            "questions": [
              {
                "id": "tieng-viet-2-02-tu-chi-hoat-dong-q1",
                "type": "multiple-choice",
                "prompt": "Từ nào dưới đây là từ chỉ hoạt động?",
                "visual": "📖  🎒  🌸  🐱",
                "options": [
                  "Cặp sách",
                  "Đọc bài",
                  "Bông hoa",
                  "Con mèo"
                ],
                "correctIndex": 1,
                "hint": "Việc em làm khi mở trang sách ra.",
                "explanation": "\"Đọc bài\" là từ chỉ hoạt động."
              },
              {
                "id": "tieng-viet-2-02-tu-chi-hoat-dong-q2",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Bạn Lan đang tưới hoa ngoài vườn\", từ nào chỉ hoạt động?",
                "visual": "👧🚿🌻",
                "options": [
                  "Bạn Lan",
                  "ngoài vườn",
                  "tưới",
                  "hoa"
                ],
                "correctIndex": 2,
                "hint": "Bạn Lan đang làm việc gì?",
                "explanation": "Từ \"tưới\" (tưới hoa) là từ chỉ hoạt động của bạn Lan."
              },
              {
                "id": "tieng-viet-2-02-tu-chi-hoat-dong-q3",
                "type": "multiple-choice",
                "prompt": "Từ nào chỉ hoạt động của con chim bồ câu?",
                "visual": "🕊️ ☁️",
                "options": [
                  "Bay lượn",
                  "Cây bàng",
                  "Xanh biếc",
                  "Cái lồng"
                ],
                "correctIndex": 0,
                "hint": "Con chim dùng đôi cánh để làm gì trên bầu trời?",
                "explanation": "\"Bay lượn\" là từ chỉ hoạt động của chim bồ câu."
              },
              {
                "id": "tieng-viet-2-02-tu-chi-hoat-dong-q4",
                "type": "multiple-choice",
                "prompt": "Nhóm từ nào gồm toàn các từ chỉ hoạt động học tập ở trường?",
                "visual": "🏫 ✍️ 📖 🙋",
                "options": [
                  "Bàn, ghế, phấn, bảng",
                  "Nghe giảng, viết bài, phát biểu",
                  "Cao lớn, thông minh, ngoan ngoãn",
                  "Thầy giáo, cô giáo, bạn bè"
                ],
                "correctIndex": 1,
                "hint": "Những việc học sinh làm trong giờ học.",
                "explanation": "\"Nghe giảng, viết bài, phát biểu\" là các từ chỉ hoạt động học tập."
              },
              {
                "id": "tieng-viet-2-02-tu-chi-hoat-dong-q5",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Mẹ nấu cơm trong bếp\", từ chỉ hoạt động là:",
                "visual": "👩🍳🍚",
                "options": [
                  "Mẹ",
                  "trong bếp",
                  "bếp",
                  "nấu cơm"
                ],
                "correctIndex": 3,
                "hint": "Mẹ đang làm việc gì?",
                "explanation": "\"Nấu cơm\" là từ chỉ hoạt động của mẹ."
              }
            ]
          },
          {
            "id": "tieng-viet-2-03-tu-chi-dac-diem",
            "lessonNo": 23,
            "title": "Từ chỉ đặc điểm",
            "icon": "🌈",
            "description": "Nhận biết từ chỉ màu sắc, hình dáng, kích thước và tính nết!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🌈 3. Từ chỉ đặc điểm là gì?</h3>\n  <p><strong>Từ chỉ đặc điểm</strong> cho biết màu sắc, hình dáng, kích thước, mùi vị hoặc tính tình của người và vật.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🎨 Màu sắc: đỏ tươi, xanh biếc, vàng óng, trắng tinh</div>\n    <div>📏 Hình dáng: cao lớn, tròn xoe, nhỏ nhắn | 💖 Tính nết: chăm chỉ, hiền lành, lễ phép</div>\n  </div>\n  <ul>\n    <li>Trả lời cho câu hỏi: <strong>Thế nào?</strong></li>\n    <li>Mùi vị: thơm ngát, ngọt lịm, chua chua</li>\n    <li>Tính cách con người: ngoan ngoãn, dũng cảm, thật thà</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Màu sắc, hình dáng, mùi vị, tính nết đều là từ chỉ đặc điểm!\n  </div>\n</div>\n",
            "visualAid": "🍎 đỏ tươi | 🌕 tròn xoe | 🍯 ngọt lịm | 👧 ngoan ngoãn",
            "questions": [
              {
                "id": "tieng-viet-2-03-tu-chi-dac-diem-q1",
                "type": "multiple-choice",
                "prompt": "Từ nào dưới đây là từ chỉ đặc điểm về màu sắc?",
                "visual": "🎨 🌿 ☀️",
                "options": [
                  "Chạy bộ",
                  "Xanh biếc",
                  "Cái bàn",
                  "Học sinh"
                ],
                "correctIndex": 1,
                "hint": "Từ nào nói về màu xanh đẹp của bầu trời hay mặt nước?",
                "explanation": "\"Xanh biếc\" là từ chỉ đặc điểm về màu sắc."
              },
              {
                "id": "tieng-viet-2-03-tu-chi-dac-diem-q2",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Quả cam chín vàng óng và ngọt lịm\", những từ nào chỉ đặc điểm?",
                "visual": "🍊✨",
                "options": [
                  "Quả cam",
                  "chín, và",
                  "vàng óng, ngọt lịm",
                  "Quả, và"
                ],
                "correctIndex": 2,
                "hint": "Tìm từ chỉ màu sắc và vị của quả cam.",
                "explanation": "\"Vàng óng\" (màu sắc) và \"ngọt lịm\" (mùi vị) là các từ chỉ đặc điểm."
              },
              {
                "id": "tieng-viet-2-03-tu-chi-dac-diem-q3",
                "type": "multiple-choice",
                "prompt": "Từ nào dưới đây chỉ tính nết tốt đẹp của học sinh?",
                "visual": "👧🌟",
                "options": [
                  "Chăm chỉ",
                  "Cây thước",
                  "Nhảy dây",
                  "Màu tím"
                ],
                "correctIndex": 0,
                "hint": "Đức tính chịu khó học tập và làm việc.",
                "explanation": "\"Chăm chỉ\" là từ chỉ đặc điểm về tính nết."
              },
              {
                "id": "tieng-viet-2-03-tu-chi-dac-diem-q4",
                "type": "multiple-choice",
                "prompt": "Nhóm từ nào dưới đây gồm toàn các từ chỉ hình dáng, kích thước?",
                "visual": "📏 🐘 🐁",
                "options": [
                  "Đỏ, vàng, tím, hồng",
                  "Ăn, uống, ngủ, nghỉ",
                  "Sách, vở, bút, thước",
                  "Cao lớn, nhỏ nhắn, tròn xoe"
                ],
                "correctIndex": 3,
                "hint": "Những từ tả vóc dáng cao, nhỏ hay hình tròn.",
                "explanation": "\"Cao lớn, nhỏ nhắn, tròn xoe\" là các từ chỉ hình dáng, kích thước."
              },
              {
                "id": "tieng-viet-2-03-tu-chi-dac-diem-q5",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Đôi mắt chú mèo tròn xoe\", từ chỉ đặc điểm là:",
                "visual": "🐱👀",
                "options": [
                  "Đôi mắt",
                  "tròn xoe",
                  "chú mèo",
                  "Đôi"
                ],
                "correctIndex": 1,
                "hint": "Đôi mắt chú mèo như thế nào?",
                "explanation": "\"Tròn xoe\" là từ chỉ đặc điểm của đôi mắt chú mèo."
              }
            ]
          },
          {
            "id": "tieng-viet-2-04-cau-ai-la-gi",
            "lessonNo": 24,
            "title": "Câu kiểu Ai là gì?",
            "icon": "👩‍🏫",
            "description": "Đặt câu và nhận biết mẫu câu giới thiệu Ai là gì?!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>👩‍🏫 4. Mẫu câu giới thiệu: Ai là gì?</h3>\n  <p>Câu kiểu <strong>Ai là gì?</strong> thường dùng để <strong>giới thiệu</strong> hoặc nhận định về một người, một con vật hay một đồ vật.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>👧 <strong>Em</strong> / <strong>là học sinh lớp 2.</strong></div>\n    <div>🐦 <strong>Chim bồ câu</strong> / <strong>là loài chim biểu tượng của hòa bình.</strong></div>\n  </div>\n  <ul>\n    <li>Gồm 2 bộ phận: bộ phận trả lời câu hỏi <strong>Ai (cái gì, con gì)?</strong> và bộ phận <strong>là gì?</strong></li>\n    <li>Trong câu luôn có từ <strong>\"là\"</strong> nối hai bộ phận</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Câu giới thiệu có chữ \"là\" ở giữa chính là kiểu câu Ai là gì?!\n  </div>\n</div>\n",
            "visualAid": "[Ai / Cái gì / Con gì] + [là gì?] → Em là học sinh lớp 2.",
            "questions": [
              {
                "id": "tieng-viet-2-04-cau-ai-la-gi-q1",
                "type": "multiple-choice",
                "prompt": "Câu nào dưới đây được viết theo mẫu câu \"Ai là gì?\"?",
                "visual": "👧 🏫",
                "options": [
                  "Em là học sinh lớp Hai.",
                  "Em đang đọc truyện tranh.",
                  "Bạn Lan hát rất hay.",
                  "Sân trường rất rộng rãi."
                ],
                "correctIndex": 0,
                "hint": "Tìm câu dùng để giới thiệu và có từ \"là\".",
                "explanation": "\"Em là học sinh lớp Hai.\" thuộc mẫu câu giới thiệu Ai là gì?."
              },
              {
                "id": "tieng-viet-2-04-cau-ai-la-gi-q2",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Bố em là bác sĩ\", bộ phận trả lời cho câu hỏi \"là gì?\" là:",
                "visual": "👨‍⚕️ Bố em / là bác sĩ.",
                "options": [
                  "Bố em",
                  "là bác sĩ",
                  "Bố",
                  "em"
                ],
                "correctIndex": 1,
                "hint": "Bộ phận bắt đầu bằng chữ \"là\".",
                "explanation": "\"là bác sĩ\" trả lời cho câu hỏi \"là gì?\"."
              },
              {
                "id": "tieng-viet-2-04-cau-ai-la-gi-q3",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Quyển sách là người bạn tốt của em\", bộ phận nào trả lời câu hỏi \"Cái gì?\"?",
                "visual": "📖 Quyển sách / là người bạn tốt của em.",
                "options": [
                  "là người bạn tốt",
                  "của em",
                  "Quyển sách",
                  "người bạn"
                ],
                "correctIndex": 2,
                "hint": "Đồ vật được giới thiệu ở đầu câu.",
                "explanation": "\"Quyển sách\" trả lời cho câu hỏi \"Cái gì?\"."
              },
              {
                "id": "tieng-viet-2-04-cau-ai-la-gi-q4",
                "type": "multiple-choice",
                "prompt": "Câu \"Cô giáo là người mẹ thứ hai của em.\" dùng để làm gì?",
                "visual": "👩‍🏫💖",
                "options": [
                  "Dùng để hỏi",
                  "Dùng để kể hoạt động chạy nhảy",
                  "Dùng để sai khiến",
                  "Dùng để giới thiệu, nhận định về cô giáo"
                ],
                "correctIndex": 3,
                "hint": "Mẫu câu Ai là gì? dùng để giới thiệu hoặc nêu nhận định.",
                "explanation": "Câu kiểu Ai là gì? dùng để giới thiệu hoặc nêu nhận định."
              },
              {
                "id": "tieng-viet-2-04-cau-ai-la-gi-q5",
                "type": "multiple-choice",
                "prompt": "Ghép vế thích hợp với \"Con trâu...\" để tạo thành câu kiểu \"Ai (con gì) là gì?\":",
                "visual": "🐃 Con trâu ...",
                "options": [
                  "đang gặm cỏ trên đồng.",
                  "là bạn của nhà nông.",
                  "rất khỏe mạnh.",
                  "kéo cày rất giỏi."
                ],
                "correctIndex": 1,
                "hint": "Chọn vế bắt đầu bằng từ \"là\".",
                "explanation": "\"Con trâu là bạn của nhà nông.\" là câu kiểu Ai là gì?."
              }
            ]
          },
          {
            "id": "tieng-viet-2-05-cau-ai-lam-gi",
            "lessonNo": 25,
            "title": "Câu kiểu Ai làm gì?",
            "icon": "⚽",
            "description": "Kể về hoạt động của người và vật bằng mẫu câu Ai làm gì?!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>⚽ 5. Mẫu câu kể hoạt động: Ai làm gì?</h3>\n  <p>Câu kiểu <strong>Ai làm gì?</strong> dùng để kể về <strong>hoạt động</strong> của con người hoặc con vật.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>👦 <strong>Các bạn học sinh</strong> / <strong>đang tập thể dục trên sân trường.</strong></div>\n    <div>🐝 <strong>Đàn ong</strong> / <strong>bay đi tìm mật hoa.</strong></div>\n  </div>\n  <ul>\n    <li>Bộ phận 1: <strong>Ai (con gì)?</strong> — chỉ người hoặc vật thực hiện hoạt động</li>\n    <li>Bộ phận 2: <strong>làm gì?</strong> — có chứa từ chỉ hoạt động (đọc, viết, bay, chạy...)</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Câu có kể việc làm, hành động (đọc, viết, nấu, bay...) là câu Ai làm gì?!\n  </div>\n</div>\n",
            "visualAid": "[Ai / Con gì] + [làm gì?] → Đàn chim / đang hót trên cành cây.",
            "questions": [
              {
                "id": "tieng-viet-2-05-cau-ai-lam-gi-q1",
                "type": "multiple-choice",
                "prompt": "Câu nào dưới đây thuộc mẫu câu \"Ai làm gì?\"?",
                "visual": "👵📖",
                "options": [
                  "Bà ngoại là giáo viên về hưu.",
                  "Bà ngoại đang kể chuyện cổ tích cho bé nghe.",
                  "Tóc bà ngoại đã bạc trắng.",
                  "Bà ngoại rất hiền từ."
                ],
                "correctIndex": 1,
                "hint": "Tìm câu nói về hoạt động (việc làm) của bà ngoại.",
                "explanation": "\"Bà ngoại đang kể chuyện cổ tích cho bé nghe.\" kể hoạt động của bà nên thuộc kiểu Ai làm gì?."
              },
              {
                "id": "tieng-viet-2-05-cau-ai-lam-gi-q2",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Chú mèo con đang rình bắt chuột\", bộ phận trả lời câu hỏi \"làm gì?\" là:",
                "visual": "🐱🐭",
                "options": [
                  "Chú mèo con",
                  "đang rình bắt chuột",
                  "Chú mèo",
                  "chuột"
                ],
                "correctIndex": 1,
                "hint": "Chú mèo con đang thực hiện hoạt động gì?",
                "explanation": "\"đang rình bắt chuột\" trả lời cho câu hỏi \"làm gì?\"."
              },
              {
                "id": "tieng-viet-2-05-cau-ai-lam-gi-q3",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Bác nông dân đang gặt lúa ngoài đồng\", bộ phận nào trả lời câu hỏi \"Ai?\"?",
                "visual": "👨‍🌾🌾",
                "options": [
                  "Bác nông dân",
                  "đang gặt lúa",
                  "ngoài đồng",
                  "lúa ngoài đồng"
                ],
                "correctIndex": 0,
                "hint": "Người thực hiện công việc gặt lúa là ai?",
                "explanation": "\"Bác nông dân\" trả lời cho câu hỏi \"Ai?\"."
              },
              {
                "id": "tieng-viet-2-05-cau-ai-lam-gi-q4",
                "type": "multiple-choice",
                "prompt": "Ghép thêm vào sau \"Em và các bạn...\" để được câu kiểu \"Ai làm gì?\":",
                "visual": "👧👦 Em và các bạn ...",
                "options": [
                  "là học sinh lớp 2A.",
                  "rất vui vẻ và đoàn kết.",
                  "cùng nhau quét dọn lớp học.",
                  "đều rất chăm ngoan."
                ],
                "correctIndex": 2,
                "hint": "Chọn vế có từ chỉ hoạt động.",
                "explanation": "\"Em và các bạn cùng nhau quét dọn lớp học.\" là câu kiểu Ai làm gì?."
              },
              {
                "id": "tieng-viet-2-05-cau-ai-lam-gi-q5",
                "type": "multiple-choice",
                "prompt": "Câu nào dưới đây KHÔNG phải câu kiểu \"Ai làm gì?\"?",
                "visual": "🌸✨",
                "options": [
                  "Mẹ đang cắm hoa vào bình.",
                  "Đàn cá bơi lội dưới hồ.",
                  "Bạn Nam đang vẽ tranh.",
                  "Bông hoa hồng rất thơm."
                ],
                "correctIndex": 3,
                "hint": "Ba câu đầu kể hoạt động; câu cuối tả đặc điểm hương thơm của hoa.",
                "explanation": "\"Bông hoa hồng rất thơm.\" là câu Ai thế nào?, không phải Ai làm gì?."
              }
            ]
          },
          {
            "id": "tieng-viet-2-06-cau-ai-the-nao",
            "lessonNo": 26,
            "title": "Câu kiểu Ai thế nào?",
            "icon": "🌻",
            "description": "Miêu tả đặc điểm, tính chất của người và vật với câu Ai thế nào?!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🌻 6. Mẫu câu miêu tả: Ai thế nào?</h3>\n  <p>Câu kiểu <strong>Ai thế nào?</strong> dùng để <strong>miêu tả đặc điểm, tính chất, trạng thái</strong> của người, con vật, cây cối hoặc đồ vật.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🌞 <strong>Mặt trời mùa hè</strong> / <strong>đỏ rực và chói chang.</strong></div>\n    <div>👧 <strong>Bạn Mai</strong> / <strong>rất chăm chỉ và lễ phép.</strong></div>\n  </div>\n  <ul>\n    <li>Bộ phận 1: <strong>Ai (cái gì, con gì)?</strong></li>\n    <li>Bộ phận 2: <strong>thế nào?</strong> — chứa các từ chỉ đặc điểm (màu sắc, hình dáng, tính nết...)</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Nếu vị ngữ trả lời cho câu hỏi \"Thế nào?\" (đẹp, cao, ngoan, thơm...) thì đó là câu Ai thế nào?!\n  </div>\n</div>\n",
            "visualAid": "[Ai / Cái gì] + [thế nào?] → Bầu trời mùa thu / xanh ngắt và cao vời vợi.",
            "questions": [
              {
                "id": "tieng-viet-2-06-cau-ai-the-nao-q1",
                "type": "multiple-choice",
                "prompt": "Câu nào dưới đây được viết theo mẫu câu \"Ai thế nào?\"?",
                "visual": "🌸🌿",
                "options": [
                  "Hoa đào là loài hoa của mùa xuân.",
                  "Mẹ em đang mua hoa đào.",
                  "Cánh hoa đào mỏng manh và hồng tươi.",
                  "Em tưới nước cho cây đào."
                ],
                "correctIndex": 2,
                "hint": "Tìm câu có từ chỉ đặc điểm miêu tả cánh hoa đào.",
                "explanation": "\"Cánh hoa đào mỏng manh và hồng tươi.\" tả đặc điểm của cánh hoa nên thuộc kiểu Ai thế nào?."
              },
              {
                "id": "tieng-viet-2-06-cau-ai-the-nao-q2",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Chú bộ đội rất dũng cảm\", bộ phận trả lời cho câu hỏi \"thế nào?\" là:",
                "visual": "🪖⭐ Chú bộ đội / rất dũng cảm.",
                "options": [
                  "Chú bộ đội",
                  "rất dũng cảm",
                  "Chú",
                  "bộ đội"
                ],
                "correctIndex": 1,
                "hint": "Đặc điểm, phẩm chất của chú bộ đội là gì?",
                "explanation": "\"rất dũng cảm\" trả lời cho câu hỏi \"thế nào?\"."
              },
              {
                "id": "tieng-viet-2-06-cau-ai-the-nao-q3",
                "type": "multiple-choice",
                "prompt": "Đặt câu hỏi cho bộ phận in đậm trong câu: \"Bầu trời mùa thu **trong xanh và mát mẻ**.\"",
                "visual": "🌤️ Bầu trời mùa thu ...",
                "options": [
                  "Bầu trời mùa thu là gì?",
                  "Bầu trời mùa thu làm gì?",
                  "Bầu trời mùa thu thế nào?",
                  "Ai trong xanh và mát mẻ?"
                ],
                "correctIndex": 2,
                "hint": "\"trong xanh và mát mẻ\" là từ chỉ đặc điểm.",
                "explanation": "Vì bộ phận in đậm chỉ đặc điểm nên ta hỏi: \"Bầu trời mùa thu thế nào?\"."
              },
              {
                "id": "tieng-viet-2-06-cau-ai-the-nao-q4",
                "type": "multiple-choice",
                "prompt": "Ghép vế thích hợp với \"Bộ lông của chú thỏ...\" để được câu kiểu \"Ai (cái gì) thế nào?\":",
                "visual": "🐰 Bộ lông của chú thỏ ...",
                "options": [
                  "trắng muốt và mềm mại.",
                  "đang ăn củ cà rốt.",
                  "là món quà của mẹ.",
                  "nhảy tung tăng trên cỏ."
                ],
                "correctIndex": 0,
                "hint": "Chọn cụm từ tả màu sắc và độ mềm của bộ lông.",
                "explanation": "\"Bộ lông của chú thỏ trắng muốt và mềm mại.\" là câu kiểu Ai thế nào?."
              },
              {
                "id": "tieng-viet-2-06-cau-ai-the-nao-q5",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Con đường làng quanh co và rợp bóng tre xanh\", sự vật được miêu tả là gì?",
                "visual": "🛤️🎋",
                "options": [
                  "quanh co",
                  "rợp bóng",
                  "Con đường làng",
                  "mát mẻ"
                ],
                "correctIndex": 2,
                "hint": "Bộ phận đứng đầu câu trả lời câu hỏi \"Cái gì?\".",
                "explanation": "\"Con đường làng\" là sự vật được miêu tả trong câu."
              }
            ]
          },
          {
            "id": "tieng-viet-2-07-dau-ket-cau",
            "lessonNo": 27,
            "title": "Dấu chấm - Dấu chấm hỏi - Dấu chấm cảm",
            "icon": "❓",
            "description": "Chọn đúng dấu kết thúc câu kể, câu hỏi và câu cảm!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>❓ 7. Ba dấu câu ở cuối câu: (.) (?) (!)</h3>\n  <p>Mỗi câu khi kết thúc đều có một dấu câu phù hợp với mục đích nói:</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>📘 <strong>Dấu chấm (.)</strong> đặt cuối câu kể: <em>Em đi học đúng giờ.</em></div>\n    <div>❓ <strong>Dấu chấm hỏi (?)</strong> đặt cuối câu hỏi: <em>Hôm nay bạn học môn gì?</em></div>\n    <div>❗ <strong>Dấu chấm cảm (!)</strong> đặt cuối câu bộc lộ cảm xúc hoặc câu khiến: <em>Ôi, bông hoa đẹp quá!</em></div>\n  </div>\n  <ul>\n    <li>Sau dấu kết thúc câu, chữ cái đầu câu tiếp theo phải <strong>viết hoa</strong></li>\n    <li>Câu có từ hỏi (ai, gì, nào, bao nhiêu, vì sao...) → dùng dấu <strong>?</strong></li>\n    <li>Câu có từ cảm thán (ôi, chao ôi, a, quá, lắm...) hoặc lời khuyên bảo → dùng dấu <strong>!</strong></li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Kể chuyện dùng dấu chấm (.), hỏi han dùng chấm hỏi (?), reo vui dùng chấm cảm (!)!\n  </div>\n</div>\n",
            "visualAid": "Câu kể ➜ [ . ] | Câu hỏi ➜ [ ? ] | Câu cảm, câu khiến ➜ [ ! ]",
            "questions": [
              {
                "id": "tieng-viet-2-07-dau-ket-cau-q1",
                "type": "multiple-choice",
                "prompt": "Cuối câu hỏi: \"Hôm nay lớp mình có mấy tiết học...\" cần điền dấu câu nào?",
                "visual": "Hôm nay lớp mình có mấy tiết học [ ? ]",
                "options": [
                  "Dấu chấm (.)",
                  "Dấu chấm hỏi (?)",
                  "Dấu chấm cảm (!)",
                  "Dấu phẩy (,)"
                ],
                "correctIndex": 1,
                "hint": "Câu có từ để hỏi \"mấy tiết học\".",
                "explanation": "Đây là câu hỏi nên cuối câu phải đặt dấu chấm hỏi (?)."
              },
              {
                "id": "tieng-viet-2-07-dau-ket-cau-q2",
                "type": "multiple-choice",
                "prompt": "Cuối câu cảm: \"Ôi, cảnh biển buổi bình minh đẹp quá...\" nên đặt dấu nào?",
                "visual": "🌅 Ôi, cảnh biển buổi bình minh đẹp quá [ ! ]",
                "options": [
                  "Dấu chấm hỏi (?)",
                  "Dấu phẩy (,)",
                  "Dấu chấm cảm (!)",
                  "Dấu hai chấm (:)"
                ],
                "correctIndex": 2,
                "hint": "Câu bộc lộ cảm xúc khen ngợi có từ \"Ôi... quá\".",
                "explanation": "Câu bộc lộ cảm xúc (câu cảm) kết thúc bằng dấu chấm cảm (!)."
              },
              {
                "id": "tieng-viet-2-07-dau-ket-cau-q3",
                "type": "multiple-choice",
                "prompt": "Cuối câu kể: \"Buổi sáng, em tập thể dục cùng ông nội...\" cần điền dấu gì?",
                "visual": "🌅 Buổi sáng, em tập thể dục cùng ông nội [ . ]",
                "options": [
                  "Dấu chấm (.)",
                  "Dấu chấm hỏi (?)",
                  "Dấu phẩy (,)",
                  "Dấu ngoặc kép"
                ],
                "correctIndex": 0,
                "hint": "Đây là câu kể lại hoạt động hằng ngày.",
                "explanation": "Cuối câu kể ta dùng dấu chấm (.)."
              },
              {
                "id": "tieng-viet-2-07-dau-ket-cau-q4",
                "type": "multiple-choice",
                "prompt": "Sau dấu chấm, dấu chấm hỏi hoặc dấu chấm cảm, chữ cái đầu tiên của câu tiếp theo được viết như thế nào?",
                "visual": "... đi học. [C]ô giáo đón em ở cửa lớp.",
                "options": [
                  "Viết thường",
                  "Viết hoa",
                  "Không cần viết chữ",
                  "Viết số"
                ],
                "correctIndex": 1,
                "hint": "Quy tắc chính tả khi bắt đầu một câu mới.",
                "explanation": "Chữ cái đầu câu đứng sau dấu kết thúc câu luôn phải viết hoa."
              },
              {
                "id": "tieng-viet-2-07-dau-ket-cau-q5",
                "type": "multiple-choice",
                "prompt": "Câu nào dưới đây dùng ĐÚNG dấu câu ở cuối câu?",
                "visual": "✅ Chọn câu dùng đúng dấu!",
                "options": [
                  "Bạn tên là gì.",
                  "Em rất yêu quý cô giáo?",
                  "A, mẹ đã đi làm về rồi!",
                  "Hôm nay trời nắng đẹp?"
                ],
                "correctIndex": 2,
                "hint": "Tiếng reo vui \"A, mẹ đã đi làm về rồi!\" là câu cảm.",
                "explanation": "\"A, mẹ đã đi làm về rồi!\" là câu cảm reo vui nên dùng dấu chấm cảm (!) là hoàn toàn đúng."
              }
            ]
          },
          {
            "id": "tieng-viet-2-08-dau-phay",
            "lessonNo": 28,
            "title": "Dấu phẩy trong câu",
            "icon": "✍️",
            "description": "Biết đặt dấu phẩy để ngăn cách các từ cùng loại trong câu!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>✍️ 8. Công dụng của dấu phẩy (,)</h3>\n  <p><strong>Dấu phẩy (,)</strong> nằm ở trong câu, giúp ngăn cách các từ ngữ cùng chỉ sự vật, hoạt động hoặc đặc điểm được liệt kê liên tiếp.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🍎 Trong vườn có <strong>cam, bưởi, ổi, xoài</strong>.</div>\n    <div>🏃 Giờ ra chơi, chúng em <strong>nhảy dây, đá cầu, đuổi bắt</strong>.</div>\n  </div>\n  <ul>\n    <li>Dấu phẩy đặt giữa các từ cùng loại đứng cạnh nhau</li>\n    <li>Dấu phẩy còn ngăn cách bộ phận chỉ thời gian, nơi chốn ở đầu câu (<em>Buổi sáng, em đi học.</em>)</li>\n    <li>Khi đọc gặp dấu phẩy, em nhớ ngắt hơi ngắn nhé!</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Khi kể tên nhiều vật, nhiều việc liên tiếp, hãy đặt dấu phẩy ở giữa chúng!\n  </div>\n</div>\n",
            "visualAid": "🍎 cam, bưởi, ổi, xoài | 🖍️ bút chì, thước kẻ, tẩy",
            "questions": [
              {
                "id": "tieng-viet-2-08-dau-phay-q1",
                "type": "multiple-choice",
                "prompt": "Câu nào dưới đây đặt dấu phẩy ĐÚNG vị trí?",
                "visual": "🎒 Bút, thước, vở",
                "options": [
                  "Trong cặp em có sách, vở, bút chì và thước kẻ.",
                  "Trong, cặp em có sách vở bút chì và thước kẻ.",
                  "Trong cặp em có sách vở bút, chì và thước, kẻ.",
                  "Trong cặp, em có sách vở, bút chì."
                ],
                "correctIndex": 0,
                "hint": "Dấu phẩy dùng để ngăn cách các đồ dùng học tập được liệt kê: sách, vở, bút chì.",
                "explanation": "Dấu phẩy ngăn cách các từ cùng chỉ đồ dùng học tập: \"sách, vở, bút chì\"."
              },
              {
                "id": "tieng-viet-2-08-dau-phay-q2",
                "type": "multiple-choice",
                "prompt": "Cần đặt dấu phẩy vào đâu trong câu: \"Mùa xuân hoa đào hoa mai hoa cúc đua nhau nở.\"?",
                "visual": "🌸🌼🌺",
                "options": [
                  "Sau chữ \"đua\" và chữ \"nhau\"",
                  "Giữa các tên loài hoa: \"Mùa xuân, hoa đào, hoa mai, hoa cúc đua nhau nở.\"",
                  "Sau chữ \"nở\"",
                  "Giữa chữ \"hoa\" và chữ \"đào\""
                ],
                "correctIndex": 1,
                "hint": "Ngăn cách từ chỉ thời gian đầu câu và các tên loài hoa.",
                "explanation": "Viết đúng là: \"Mùa xuân, hoa đào, hoa mai, hoa cúc đua nhau nở.\""
              },
              {
                "id": "tieng-viet-2-08-dau-phay-q3",
                "type": "multiple-choice",
                "prompt": "Dấu phẩy trong câu: \"Bạn Minh thông minh, chăm chỉ, ngoan ngoãn.\" dùng để làm gì?",
                "visual": "👦 thông minh, chăm chỉ, ngoan ngoãn",
                "options": [
                  "Để kết thúc câu hỏi",
                  "Để ngăn cách các từ cùng chỉ đặc điểm của bạn Minh",
                  "Để kết thúc câu kể",
                  "Để bộc lộ sự ngạc nhiên"
                ],
                "correctIndex": 1,
                "hint": "Các từ \"thông minh\", \"chăm chỉ\", \"ngoan ngoãn\" đều là từ loại gì?",
                "explanation": "Dấu phẩy ngăn cách các từ cùng chỉ đặc điểm tính nết của bạn Minh."
              },
              {
                "id": "tieng-viet-2-08-dau-phay-q4",
                "type": "multiple-choice",
                "prompt": "Khi đọc bài, gặp dấu phẩy em cần đọc như thế nào?",
                "visual": "📖 Dấu phẩy (,)",
                "options": [
                  "Đọc liền không nghỉ",
                  "Ngắt hơi ngắn (nghỉ ngắn hơn dấu chấm)",
                  "Dừng hẳn không đọc nữa",
                  "Lên giọng thật cao như câu hỏi"
                ],
                "correctIndex": 1,
                "hint": "Dấu phẩy giúp câu văn rõ ý và người đọc lấy hơi nhẹ.",
                "explanation": "Khi gặp dấu phẩy, ta ngắt hơi ngắn (ngắn hơn dấu chấm)."
              },
              {
                "id": "tieng-viet-2-08-dau-phay-q5",
                "type": "multiple-choice",
                "prompt": "Điền dấu câu thích hợp vào hai ô trống: \"Trên đồng cỏ [ ] đàn bò [ ] đàn cừu đang thong thả gặm cỏ.\"",
                "visual": "🐄🐑 Trên đồng cỏ [ , ] đàn bò [ , ] đàn cừu...",
                "options": [
                  "Dấu chấm hỏi (?)",
                  "Dấu chấm cảm (!)",
                  "Dấu phẩy (,)",
                  "Dấu chấm (.)"
                ],
                "correctIndex": 2,
                "hint": "Dấu câu nằm ở giữa câu để ngăn cách các bộ phận.",
                "explanation": "Cả hai vị trí giữa câu đều cần điền dấu phẩy (,)."
              }
            ]
          },
          {
            "id": "tieng-viet-2-09-tu-gia-dinh-ho-hang",
            "lessonNo": 29,
            "title": "Mở rộng vốn từ: Gia đình & Họ hàng",
            "icon": "👨‍👩‍👧‍👦",
            "description": "Hiểu tên gọi những người thân bên nội, bên ngoại và tình cảm gia đình!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>👨‍👩‍👧‍👦 9. Gia đình và Họ hàng thân yêu</h3>\n  <p>Gia đình và họ hàng gồm những người có quan hệ ruột thịt bên <strong>họ nội</strong> (họ của bố) và <strong>họ ngoại</strong> (họ của mẹ).</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>👴👵 Họ nội: ông nội, bà nội, bác, chú, thím, cô</div>\n    <div>👴👵 Họ ngoại: ông ngoại, bà ngoại, cậu, mợ, dì</div>\n  </div>\n  <ul>\n    <li>Bố mẹ sinh ra bố gọi là <strong>ông bà nội</strong>; bố mẹ sinh ra mẹ gọi là <strong>ông bà ngoại</strong></li>\n    <li>Em trai của bố gọi là <strong>chú</strong>, em gái của bố gọi là <strong>cô</strong></li>\n    <li>Em trai của mẹ gọi là <strong>cậu</strong>, em gái của mẹ gọi là <strong>dì</strong></li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Bên bố là họ nội (ông bà nội, cô, chú); bên mẹ là họ ngoại (ông bà ngoại, cậu, dì)!\n  </div>\n</div>\n",
            "visualAid": "👴👵 Ông bà nội/ngoại ❤️ 👨👩 Bố mẹ ❤️ 👧👦 Con cháu",
            "questions": [
              {
                "id": "tieng-viet-2-09-tu-gia-dinh-ho-hang-q1",
                "type": "multiple-choice",
                "prompt": "Bố mẹ sinh ra mẹ của em được em gọi là gì?",
                "visual": "👴👵 ➜ 👩 Mẹ ➜ 👧 Em",
                "options": [
                  "Ông bà nội",
                  "Ông bà ngoại",
                  "Cô chú",
                  "Cậu mợ"
                ],
                "correctIndex": 1,
                "hint": "Những người thân bên phía mẹ thuộc họ ngoại.",
                "explanation": "Bố mẹ sinh ra mẹ của em là ông ngoại và bà ngoại."
              },
              {
                "id": "tieng-viet-2-09-tu-gia-dinh-ho-hang-q2",
                "type": "multiple-choice",
                "prompt": "Em trai của bố được em gọi là gì?",
                "visual": "👨 Bố & 👱‍♂️ Em trai của bố",
                "options": [
                  "Cậu",
                  "Dượng",
                  "Chú",
                  "Bác"
                ],
                "correctIndex": 2,
                "hint": "Anh trai của bố gọi là bác, còn em trai của bố gọi là...",
                "explanation": "Em trai của bố được gọi là chú."
              },
              {
                "id": "tieng-viet-2-09-tu-gia-dinh-ho-hang-q3",
                "type": "multiple-choice",
                "prompt": "Em gái của mẹ được em gọi là gì?",
                "visual": "👩 Mẹ & 👱‍♀️ Em gái của mẹ",
                "options": [
                  "Cô",
                  "Thím",
                  "Mợ",
                  "Dì"
                ],
                "correctIndex": 3,
                "hint": "Em gái của bố là cô, còn em gái của mẹ là...",
                "explanation": "Em gái của mẹ được gọi là dì."
              },
              {
                "id": "tieng-viet-2-09-tu-gia-dinh-ho-hang-q4",
                "type": "multiple-choice",
                "prompt": "Từ ngữ nào dưới đây nói về tình cảm yêu thương, đùm bọc trong gia đình?",
                "visual": "👨‍👩‍👧‍👦💖",
                "options": [
                  "Sum họp, đầm ấm, hiếu thảo",
                  "Trường học, thư viện, sân chơi",
                  "Sông ngòi, núi đồi, biển cả",
                  "Bút mực, phấn trắng, bảng đen"
                ],
                "correctIndex": 0,
                "hint": "Tìm những từ thể hiện sự quây quần và kính yêu ông bà cha mẹ.",
                "explanation": "\"Sum họp, đầm ấm, hiếu thảo\" là những từ nói về tình cảm gia đình."
              },
              {
                "id": "tieng-viet-2-09-tu-gia-dinh-ho-hang-q5",
                "type": "multiple-choice",
                "prompt": "Câu tục ngữ: \"Anh em như thể tay chân / Rách lành đùm bọc, dở hay đỡ đần\" khuyên chúng ta điều gì?",
                "visual": "👦🤝👧 Anh em một nhà",
                "options": [
                  "Anh em trong nhà phải biết yêu thương, giúp đỡ lẫn nhau",
                  "Chỉ cần chăm sóc đôi tay và đôi chân",
                  "Ai làm việc của người ấy, không cần quan tâm",
                  "Chỉ chơi với bạn bè ở lớp"
                ],
                "correctIndex": 0,
                "hint": "Tay và chân trên cùng một cơ thể luôn gắn bó với nhau.",
                "explanation": "Câu tục ngữ khuyên anh chị em trong gia đình phải gắn bó, yêu thương và giúp đỡ nhau."
              }
            ]
          },
          {
            "id": "tieng-viet-2-10-tu-truong-hoc-ban-be",
            "lessonNo": 30,
            "title": "Mở rộng vốn từ: Trường học & Bạn bè",
            "icon": "🏫",
            "description": "Làm giàu vốn từ về mái trường, thầy cô, bạn bè và đồ dùng học tập!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🏫 10. Vốn từ về Trường học và Bạn bè</h3>\n  <p>Trường học là ngôi nhà thứ hai của em, nơi có thầy cô tận tụy và bạn bè thân thương.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🏫 Nơi chốn ở trường: phòng học, thư viện, sân trường, phòng y tế</div>\n    <div>🤝 Tình cảm bạn bè: đoàn kết, chia sẻ, giúp đỡ, thân thiết</div>\n  </div>\n  <ul>\n    <li>Người ở trường: thầy hiệu trưởng, cô giáo, thầy tổng phụ trách, bác bảo vệ, bạn học</li>\n    <li>Hoạt động ở trường: chào cờ, học bài, đọc sách ở thư viện, vui chơi</li>\n    <li>Đồ dùng học tập: sách giáo khoa, vở ô li, bút mực, thước kẻ</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Yêu trường lớp là kính trọng thầy cô, đoàn kết với bạn và giữ gìn đồ dùng học tập!\n  </div>\n</div>\n",
            "visualAid": "🏫 Trường học | 👩‍🏫 Thầy cô | 👧🤝👦 Bạn bè đoàn kết",
            "questions": [
              {
                "id": "tieng-viet-2-10-tu-truong-hoc-ban-be-q1",
                "type": "multiple-choice",
                "prompt": "Nơi có rất nhiều sách, truyện, báo thiếu nhi trong trường để học sinh đến đọc được gọi là gì?",
                "visual": "📚🏫",
                "options": [
                  "Sân bóng",
                  "Thư viện",
                  "Nhà bếp",
                  "Phòng bảo vệ"
                ],
                "correctIndex": 1,
                "hint": "Phòng đọc sách của trường.",
                "explanation": "Nơi lưu giữ sách báo cho học sinh đọc gọi là thư viện."
              },
              {
                "id": "tieng-viet-2-10-tu-truong-hoc-ban-be-q2",
                "type": "multiple-choice",
                "prompt": "Nhóm từ nào dưới đây chỉ các đồ dùng học tập của học sinh?",
                "visual": "🎒✏️📏📘",
                "options": [
                  "Bút mực, thước kẻ, vở ô li, tẩy",
                  "Nồi cơm, chảo rán, bát đũa, thìa",
                  "Cây tre, cây đa, hoa sen, cỏ gà",
                  "Xe máy, tàu hỏa, máy bay, thuyền"
                ],
                "correctIndex": 0,
                "hint": "Những đồ vật em để trong cặp sách mang đến lớp.",
                "explanation": "\"Bút mực, thước kẻ, vở ô li, tẩy\" là các đồ dùng học tập."
              },
              {
                "id": "tieng-viet-2-10-tu-truong-hoc-ban-be-q3",
                "type": "multiple-choice",
                "prompt": "Từ ngữ nào thể hiện tình cảm tốt đẹp giữa các bạn học sinh trong lớp?",
                "visual": "👧🤝👦",
                "options": [
                  "Tranh giành",
                  "Đoàn kết, thân ái",
                  "Trêu chọc",
                  "Ích kỷ"
                ],
                "correctIndex": 1,
                "hint": "Tình cảm gắn bó, biết nhường nhịn và giúp đỡ bạn.",
                "explanation": "\"Đoàn kết, thân ái\" thể hiện tình bạn đẹp ở trường lớp."
              },
              {
                "id": "tieng-viet-2-10-tu-truong-hoc-ban-be-q4",
                "type": "multiple-choice",
                "prompt": "Ai là người đứng trên bục giảng dạy dỗ, truyền đạt kiến thức cho chúng em hằng ngày?",
                "visual": "👩‍🏫👨‍🏫",
                "options": [
                  "Thầy giáo, cô giáo",
                  "Chú phi công",
                  "Bác thợ xây",
                  "Cô bán hàng"
                ],
                "correctIndex": 0,
                "hint": "Người dạy học ở trường.",
                "explanation": "Thầy giáo, cô giáo là người dạy dỗ học sinh ở trường."
              },
              {
                "id": "tieng-viet-2-10-tu-truong-hoc-ban-be-q5",
                "type": "multiple-choice",
                "prompt": "Khi bạn cùng bàn quên mang bút, em nên làm gì?",
                "visual": "✏️🤝😊",
                "options": [
                  "Mặc kệ bạn không quan tâm",
                  "Cười chê bạn đãng trí",
                  "Vui vẻ cho bạn mượn chiếc bút dự phòng của mình",
                  "Giấu hết bút của mình đi"
                ],
                "correctIndex": 2,
                "hint": "Bạn bè tốt luôn sẵn sàng sẻ chia khi bạn gặp khó khăn.",
                "explanation": "Cho bạn mượn bút dự phòng thể hiện sự sẻ chia, giúp đỡ bạn bè."
              }
            ]
          },
          {
            "id": "tieng-viet-2-11-tu-thien-nhien-bon-mua",
            "lessonNo": 31,
            "title": "Mở rộng vốn từ: Thiên nhiên & Bốn mùa",
            "icon": "🌸",
            "description": "Khám phá từ ngữ miêu tả cảnh vật thiên nhiên và bốn mùa Xuân - Hạ - Thu - Đông!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🌸 11. Thiên nhiên và Bốn mùa trong năm</h3>\n  <p>Một năm có <strong>bốn mùa</strong>: Xuân, Hạ (Hè), Thu, Đông. Mỗi mùa đều có vẻ đẹp thiên nhiên riêng.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🌸 <strong>Mùa xuân</strong>: ấm áp, trăm hoa đua nở, chồi non lộc biếc</div>\n    <div>☀️ <strong>Mùa hạ</strong>: nắng vàng rực rỡ, hoa phượng đỏ, tiếng ve ngân</div>\n    <div>🍂 <strong>Mùa thu</strong>: trời xanh mát mẻ, hương cốm mới, trăng rằm Trung thu | ❄️ <strong>Mùa đông</strong>: gió lạnh, cây bàng rụng lá</div>\n  </div>\n  <ul>\n    <li>Từ chỉ sự vật thiên nhiên: mặt trời, đám mây, dòng sông, ngọn núi, cánh đồng</li>\n    <li>Từ chỉ thời tiết bốn mùa: ấm áp (xuân), oi bức/nắng chói chang (hạ), mát mẻ/se lạnh (thu), giá rét (đông)</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Xuân ấm hoa nở, Hạ nắng ve kêu, Thu mát trăng rằm, Đông lạnh áo ấm!\n  </div>\n</div>\n",
            "visualAid": "🌸 Xuân ấm áp | ☀️ Hạ nắng vàng | 🍂 Thu mát mẻ | ❄️ Đông giá lạnh",
            "questions": [
              {
                "id": "tieng-viet-2-11-tu-thien-nhien-bon-mua-q1",
                "type": "multiple-choice",
                "prompt": "Một năm có bốn mùa theo thứ tự nào?",
                "visual": "🌸 ➜ ☀️ ➜ 🍂 ➜ ❄️",
                "options": [
                  "Xuân, Hạ, Thu, Đông",
                  "Đông, Hạ, Xuân, Thu",
                  "Hạ, Đông, Xuân, Thu",
                  "Thu, Xuân, Đông, Hạ"
                ],
                "correctIndex": 0,
                "hint": "Bắt đầu từ mùa Tết trồng cây đầu năm đến mùa lạnh cuối năm.",
                "explanation": "Bốn mùa trong năm theo thứ tự là: Xuân, Hạ (Hè), Thu, Đông."
              },
              {
                "id": "tieng-viet-2-11-tu-thien-nhien-bon-mua-q2",
                "type": "multiple-choice",
                "prompt": "Từ ngữ nào phù hợp nhất để miêu tả thời tiết mùa xuân?",
                "visual": "🌸🌱",
                "options": [
                  "Giá rét, băng tuyết",
                  "Ấm áp, cây cối đâm chồi nảy lộc",
                  "Nắng gắt, tiếng ve kêu râm ran",
                  "Lá vàng rơi xào xạc"
                ],
                "correctIndex": 1,
                "hint": "Mùa xuân có mưa phùn nhẹ và cây cối nảy mầm xanh tươi.",
                "explanation": "Mùa xuân thời tiết ấm áp, cây cối đâm chồi nảy lộc, trăm hoa đua nở."
              },
              {
                "id": "tieng-viet-2-11-tu-thien-nhien-bon-mua-q3",
                "type": "multiple-choice",
                "prompt": "Hoa phượng nở đỏ rực và tiếng ve kêu râm ran là dấu hiệu của mùa nào?",
                "visual": "🌺🪲☀️",
                "options": [
                  "Mùa xuân",
                  "Mùa đông",
                  "Mùa hạ (mùa hè)",
                  "Mùa thu"
                ],
                "correctIndex": 2,
                "hint": "Mùa chúng em được nghỉ hè!",
                "explanation": "Hoa phượng đỏ và tiếng ve ngân là đặc trưng của mùa hạ (mùa hè)."
              },
              {
                "id": "tieng-viet-2-11-tu-thien-nhien-bon-mua-q4",
                "type": "multiple-choice",
                "prompt": "Mùa nào trong năm có đêm hội rước đèn Tết Trung thu và bầu trời trong xanh, gió heo may mát mẻ?",
                "visual": "🌕🏮🍂",
                "options": [
                  "Mùa hạ",
                  "Mùa thu",
                  "Mùa đông",
                  "Mùa xuân"
                ],
                "correctIndex": 1,
                "hint": "Tết Trung thu vào rằm tháng Tám âm lịch.",
                "explanation": "Mùa thu có tiết trời mát mẻ và đêm rằm Trung thu rước đèn."
              },
              {
                "id": "tieng-viet-2-11-tu-thien-nhien-bon-mua-q5",
                "type": "multiple-choice",
                "prompt": "Nhóm từ nào dưới đây gồm toàn các từ chỉ sự vật trong thiên nhiên?",
                "visual": "⛰️🌊☁️🌞",
                "options": [
                  "Mặt trời, dòng sông, ngọn núi, đám mây",
                  "Tủ lạnh, ti vi, máy giặt, quạt điện",
                  "Bàn học, cặp sách, hộp bút, thước kẻ",
                  "Xe đạp, ô tô, xe buýt, tàu thủy"
                ],
                "correctIndex": 0,
                "hint": "Tìm những sự vật có sẵn trong tự nhiên, không phải do con người chế tạo.",
                "explanation": "\"Mặt trời, dòng sông, ngọn núi, đám mây\" là các sự vật trong thiên nhiên."
              }
            ]
          },
          {
            "id": "tieng-viet-2-12-tu-dong-nghia-trai-nghia",
            "lessonNo": 32,
            "title": "Từ có nghĩa giống nhau & trái ngược nhau",
            "icon": "🔄",
            "description": "Tìm các cặp từ cùng nghĩa và cặp từ có nghĩa trái ngược nhau!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🔄 12. Từ cùng nghĩa và Từ trái nghĩa</h3>\n  <p>Trong Tiếng Việt có những từ <strong>có nghĩa giống nhau</strong> và những cặp từ <strong>có nghĩa trái ngược nhau</strong>.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🤝 <strong>Nghĩa giống nhau</strong>: chăm chỉ = siêng năng = cần cù; vui vẻ = phấn khởi; to = lớn</div>\n    <div>↔️ <strong>Nghĩa trái ngược nhau</strong>: cao ↔ thấp; dài ↔ ngắn; sáng ↔ tối; chăm chỉ ↔ lười biếng</div>\n  </div>\n  <ul>\n    <li>Từ cùng nghĩa có thể thay thế cho nhau trong một số câu</li>\n    <li>Từ trái nghĩa đặt cạnh nhau giúp làm nổi bật sự khác biệt (ví dụ: <em>Gần mực thì đen, gần đèn thì rạng</em>)</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Thử đặt dấu \"=\" cho từ giống nghĩa và mũi tên hai chiều \"↔\" cho từ trái nghĩa!\n  </div>\n</div>\n",
            "visualAid": "🤝 chăm chỉ = siêng năng | ↔️ cao ↔ thấp, nóng ↔ lạnh",
            "questions": [
              {
                "id": "tieng-viet-2-12-tu-dong-nghia-trai-nghia-q1",
                "type": "multiple-choice",
                "prompt": "Từ nào dưới đây có nghĩa GIỐNG với từ \"chăm chỉ\"?",
                "visual": "🐝 chăm chỉ = ?",
                "options": [
                  "Lười biếng",
                  "Siêng năng",
                  "Chậm chạp",
                  "Buồn bã"
                ],
                "correctIndex": 1,
                "hint": "Con ong làm việc rất cần cù, siêng năng.",
                "explanation": "\"Siêng năng\" (hoặc cần cù, chịu khó) có nghĩa giống với \"chăm chỉ\"."
              },
              {
                "id": "tieng-viet-2-12-tu-dong-nghia-trai-nghia-q2",
                "type": "multiple-choice",
                "prompt": "Cặp từ nào dưới đây có nghĩa TRÁI NGƯỢC nhau?",
                "visual": "↔️ Trái ngược nhau",
                "options": [
                  "To - lớn",
                  "Vui vẻ - hớn hở",
                  "Cao - thấp",
                  "Hiền lành - nhân hậu"
                ],
                "correctIndex": 2,
                "hint": "Một bên vươn lên cao, một bên ở dưới thấp.",
                "explanation": "\"Cao - thấp\" là cặp từ có nghĩa trái ngược nhau."
              },
              {
                "id": "tieng-viet-2-12-tu-dong-nghia-trai-nghia-q3",
                "type": "multiple-choice",
                "prompt": "Từ trái ngược nghĩa với từ \"nóng bức\" là từ nào?",
                "visual": "🔥 nóng bức ↔ ❄️ ?",
                "options": [
                  "Oi ả",
                  "Mát mẻ / giá lạnh",
                  "Chói chang",
                  "Nóng nực"
                ],
                "correctIndex": 1,
                "hint": "Mùa hè nóng bức, còn mùa thu và mùa đông thì...",
                "explanation": "Trái ngược với \"nóng bức\" là \"mát mẻ\" hoặc \"giá lạnh\"."
              },
              {
                "id": "tieng-viet-2-12-tu-dong-nghia-trai-nghia-q4",
                "type": "multiple-choice",
                "prompt": "Từ nào có nghĩa GIỐNG với từ \"quê hương\"?",
                "visual": "🏡🌾 quê hương = ?",
                "options": [
                  "Quê quán (quê nhà)",
                  "Trường học",
                  "Bệnh viện",
                  "Siêu thị"
                ],
                "correctIndex": 0,
                "hint": "Nơi chôn nhau cắt rốn, nơi ông bà cha mẹ sinh sống.",
                "explanation": "\"Quê quán\" hoặc \"quê nhà\" có nghĩa giống với \"quê hương\"."
              },
              {
                "id": "tieng-viet-2-12-tu-dong-nghia-trai-nghia-q5",
                "type": "multiple-choice",
                "prompt": "Trong câu: \"Việc nhỏ nghĩa lớn\", hai từ nào có nghĩa trái ngược nhau?",
                "visual": "🌱 Việc nhỏ — Nghĩa lớn 🌟",
                "options": [
                  "Việc - nghĩa",
                  "nhỏ - lớn",
                  "Việc - lớn",
                  "nhỏ - nghĩa"
                ],
                "correctIndex": 1,
                "hint": "Tìm hai từ chỉ kích thước, mức độ đối lập nhau.",
                "explanation": "\"nhỏ\" và \"lớn\" là cặp từ có nghĩa trái ngược nhau."
              }
            ]
          },
          {
            "id": "tieng-viet-2-13-chinh-ta-l-n-ch-tr",
            "lessonNo": 33,
            "title": "Chính tả: Phân biệt l/n và ch/tr",
            "icon": "📝",
            "description": "Viết đúng chính tả các tiếng bắt đầu bằng l hay n, ch hay tr!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>📝 13. Phân biệt l/n và ch/tr</h3>\n  <p>Phát âm chuẩn giúp bé viết đúng chính tả các âm đầu dễ nhầm như <strong>l / n</strong> và <strong>ch / tr</strong>.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🌾 <strong>l / n</strong>: bông <strong>l</strong>úa, <strong>l</strong>ấp <strong>l</strong>ánh, <strong>l</strong>ễ phép | cái <strong>n</strong>ón, <strong>n</strong>ồi cơm, <strong>n</strong>ụ cười</div>\n    <div>🌕 <strong>ch / tr</strong>: con <strong>ch</strong>im, <strong>ch</strong>ăm <strong>ch</strong>ỉ, quả <strong>ch</strong>anh | mặt <strong>tr</strong>ăng, bầu <strong>tr</strong>ời, <strong>tr</strong>ường học</div>\n  </div>\n  <ul>\n    <li><strong>l</strong> (lờ cao): lá cây, lung linh, làm việc, lời nói</li>\n    <li><strong>n</strong> (nờ thấp): nắng ấm, non nước, nết na, nấu nướng</li>\n    <li><strong>ch</strong>: cha mẹ, chia sẻ, chổi tre | <strong>tr</strong>: cây tre, trong trẻo, trí tuệ</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Đọc cong lưỡi với l và tr; đọc thẳng lưỡi với n và ch!\n  </div>\n</div>\n",
            "visualAid": "🌾 bông lúa (l) - 👒 cái nón (n) | 🐦 con chim (ch) - 🌕 mặt trăng (tr)",
            "questions": [
              {
                "id": "tieng-viet-2-13-chinh-ta-l-n-ch-tr-q1",
                "type": "multiple-choice",
                "prompt": "Điền chữ \"l\" hoặc \"n\" vào chỗ trống: \"Bông ...úa chín vàng ngoài đồng.\"",
                "visual": "🌾 Bông ...úa",
                "options": [
                  "l (bông lúa)",
                  "n (bông núa)",
                  "tr (bông trúa)",
                  "ch (bông chúa)"
                ],
                "correctIndex": 0,
                "hint": "Cây lương thực cho hạt gạo trắng gọi là cây lúa.",
                "explanation": "Viết đúng chính tả là \"bông lúa\" (âm đầu l)."
              },
              {
                "id": "tieng-viet-2-13-chinh-ta-l-n-ch-tr-q2",
                "type": "multiple-choice",
                "prompt": "Từ nào dưới đây viết ĐÚNG chính tả?",
                "visual": "✅ Chọn từ viết đúng!",
                "options": [
                  "nễ phép",
                  "lễ phép",
                  "nấp nánh",
                  "lồi cơm"
                ],
                "correctIndex": 1,
                "hint": "Học sinh ngoan biết chào hỏi gọi là...",
                "explanation": "Viết đúng là \"lễ phép\" (còn các từ kia viết đúng phải là: lấp lánh, nồi cơm)."
              },
              {
                "id": "tieng-viet-2-13-chinh-ta-l-n-ch-tr-q3",
                "type": "multiple-choice",
                "prompt": "Điền \"ch\" hoặc \"tr\" thích hợp vào chỗ chấm: \"Mặt ...ăng tròn vành vạnh trên bầu ...ời đêm.\"",
                "visual": "🌕 Mặt ...ăng — bầu ...ời",
                "options": [
                  "ch - ch",
                  "tr - ch",
                  "tr - tr",
                  "ch - tr"
                ],
                "correctIndex": 2,
                "hint": "Cả \"trăng\" và \"trời\" đều viết với âm đầu tr.",
                "explanation": "Viết đúng là: \"Mặt trăng tròn vành vạnh trên bầu trời đêm.\" (tr - tr)."
              },
              {
                "id": "tieng-viet-2-13-chinh-ta-l-n-ch-tr-q4",
                "type": "multiple-choice",
                "prompt": "Nhóm từ nào dưới đây viết ĐÚNG chính tả hoàn toàn?",
                "visual": "🐦 🏫 🎋",
                "options": [
                  "chường học, cây che, con trim",
                  "trường học, cây tre, con chim",
                  "trường học, cây che, con chim",
                  "chường học, cây tre, con chim"
                ],
                "correctIndex": 1,
                "hint": "Ngôi trường (tr), cây tre (tr), con chim (ch).",
                "explanation": "Viết đúng là: \"trường học, cây tre, con chim\"."
              },
              {
                "id": "tieng-viet-2-13-chinh-ta-l-n-ch-tr-q5",
                "type": "multiple-choice",
                "prompt": "Điền vào chỗ chấm để hoàn thành cụm từ đúng: \"...ăm ...ỉ học hành\"",
                "visual": "📖 ...ăm ...ỉ",
                "options": [
                  "Chăm chỉ",
                  "Trăm trỉ",
                  "Trăm chỉ",
                  "Chăm trỉ"
                ],
                "correctIndex": 0,
                "hint": "Cả hai tiếng đều bắt đầu bằng âm ch.",
                "explanation": "Viết đúng là \"Chăm chỉ học hành\"."
              }
            ]
          },
          {
            "id": "tieng-viet-2-14-chinh-ta-s-x-hoi-nga",
            "lessonNo": 34,
            "title": "Chính tả: Phân biệt s/x và dấu hỏi/dấu ngã",
            "icon": "✨",
            "description": "Phân biệt âm đầu s/x và thanh hỏi, thanh ngã trong các từ quen thuộc!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>✨ 14. Phân biệt s/x và dấu hỏi (?) / dấu ngã (~)</h3>\n  <p>Hãy ghi nhớ nghĩa của từ để viết thật đúng <strong>s / x</strong> và <strong>dấu hỏi / dấu ngã</strong>!</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🌊 <strong>s / x</strong>: dòng <strong>s</strong>ông, ngôi <strong>s</strong>ao, <strong>s</strong>ạch <strong>s</strong>ẽ | mùa <strong>x</strong>uân, <strong>x</strong>inh đẹp, <strong>x</strong>anh <strong>x</strong>ao</div>\n    <div>📖 <strong>hỏi / ngã</strong>: quyển v<strong>ở</strong>, c<strong>ổ</strong> tích, v<strong>ất</strong> v<strong>ả</strong> | d<strong>ũ</strong>ng cảm, suy ngh<strong>ĩ</strong>, g<strong>õ</strong> cửa</div>\n  </div>\n  <ul>\n    <li><strong>s</strong> (sờ nặng): chim sẻ, hoa sen, sương sớm, quyển sách</li>\n    <li><strong>x</strong> (xờ nhẹ): dòng suối khác với <strong>x</strong>a <strong>x</strong>ôi, <strong>x</strong>e đạp, <strong>x</strong>ếp hàng</li>\n    <li>Từ láy âm đầu thường cùng nhóm dấu: <em>vui vẻ, nhỏ nhắn, mát mẻ</em> (dấu hỏi); <em>dễ dãi, vững vàng, kỹ lưỡng</em> (dấu ngã)</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Quyển sách, dòng sông viết s; mùa xuân, xe đạp viết x!\n  </div>\n</div>\n",
            "visualAid": "⭐ ngôi sao (s) - 🌸 mùa xuân (x) | 📖 quyển vở (?) - 🦁 dũng cảm (~)",
            "questions": [
              {
                "id": "tieng-viet-2-14-chinh-ta-s-x-hoi-nga-q1",
                "type": "multiple-choice",
                "prompt": "Điền \"s\" hoặc \"x\" vào chỗ chấm: \"Mùa ...uân đến, hoa đào nở ...inh tươi.\"",
                "visual": "🌸 Mùa ...uân — ...inh tươi",
                "options": [
                  "s - s",
                  "x - x",
                  "s - x",
                  "x - s"
                ],
                "correctIndex": 1,
                "hint": "Cả \"xuân\" và \"xinh\" đều viết bằng chữ x.",
                "explanation": "Viết đúng là: \"Mùa xuân đến, hoa đào nở xinh tươi.\" (x - x)."
              },
              {
                "id": "tieng-viet-2-14-chinh-ta-s-x-hoi-nga-q2",
                "type": "multiple-choice",
                "prompt": "Từ nào dưới đây viết ĐÚNG chính tả âm đầu s/x?",
                "visual": "📚 🌊 ⭐",
                "options": [
                  "quyển xách",
                  "dòng xông",
                  "ngôi sao",
                  "chim xẻ"
                ],
                "correctIndex": 2,
                "hint": "Bầu trời đêm có những ngôi...",
                "explanation": "\"ngôi sao\" viết đúng (các từ kia viết đúng là: quyển sách, dòng sông, chim sẻ)."
              },
              {
                "id": "tieng-viet-2-14-chinh-ta-s-x-hoi-nga-q3",
                "type": "multiple-choice",
                "prompt": "Từ nào dưới đây viết ĐÚNG dấu hỏi / dấu ngã?",
                "visual": "🦁 Dũng cảm & 🧠 Suy nghĩ",
                "options": [
                  "dủng cảm",
                  "dũng cảm",
                  "suy nghỉ",
                  "quyễn vở"
                ],
                "correctIndex": 1,
                "hint": "Chữ \"dũng\" có dấu ngã (~), chữ \"cảm\" có dấu hỏi (?).",
                "explanation": "Viết đúng là \"dũng cảm\" (còn lại viết đúng phải là: suy nghĩ, quyển vở)."
              },
              {
                "id": "tieng-viet-2-14-chinh-ta-s-x-hoi-nga-q4",
                "type": "multiple-choice",
                "prompt": "Chọn từ viết ĐÚNG chính tả để điền vào câu: \"Bé giữ gìn bàn tay luôn ...\"",
                "visual": "🧼👐",
                "options": [
                  "sạch sẽ",
                  "xạch xẽ",
                  "sạch sẻ",
                  "xạch sẽ"
                ],
                "correctIndex": 0,
                "hint": "Âm đầu là s, tiếng \"sẽ\" mang dấu ngã.",
                "explanation": "Viết đúng chính tả là \"sạch sẽ\"."
              },
              {
                "id": "tieng-viet-2-14-chinh-ta-s-x-hoi-nga-q5",
                "type": "multiple-choice",
                "prompt": "Trong các từ sau: \"cổ tích, chăm chỉ, sẻ chia, vất vả\", các tiếng có thanh hỏi là:",
                "visual": "❓ Tìm tiếng có dấu hỏi",
                "options": [
                  "tích, chăm, chia, vất",
                  "cổ, chỉ, sẻ, vả",
                  "cổ, tích, sẻ, chia",
                  "chăm, chỉ, vất, vả"
                ],
                "correctIndex": 1,
                "hint": "Quan sát dấu câu đặt trên nguyên âm của từng tiếng.",
                "explanation": "Các tiếng mang dấu hỏi (?) là: cổ, chỉ, sẻ, vả."
              }
            ]
          },
          {
            "id": "tieng-viet-2-15-doc-hieu-truyen-ngan",
            "lessonNo": 35,
            "title": "Đọc hiểu truyện ngắn thiếu nhi & Bài học đạo đức",
            "icon": "📚",
            "description": "Đọc hiểu câu chuyện hay về lòng trung thực, hiếu thảo và tình bạn!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>📚 15. Đọc hiểu truyện ngắn & Bài học làm người</h3>\n  <p>Mỗi câu chuyện thiếu nhi đều gửi gắm một bài học đẹp về lòng hiếu thảo, sự trung thực và tình yêu thương.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>📖 <strong>Đoạn truyện \"Cậu bé trung thực\"</strong>: Nam lỡ tay làm vỡ lọ hoa của mẹ. Dù rất sợ nhưng Nam đã dũng cảm khoanh tay xin lỗi mẹ. Mẹ xoa đầu Nam và khen: \"Con biết nhận lỗi là rất dũng cảm và thật thà!\"</div>\n  </div>\n  <ul>\n    <li>Khi đọc truyện, em chú ý: <strong>Nhân vật là ai? Chuyện gì đã xảy ra? Bài học rút ra là gì?</strong></li>\n    <li>Các phẩm chất đáng quý: trung thực (thật thà), hiếu thảo, lễ phép, khiêm tốn, biết sẻ chia</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Đọc kỹ từng câu trong đoạn văn, câu trả lời luôn nằm ngay trong bài đọc!\n  </div>\n</div>\n",
            "visualAid": "📖 Đọc kỹ đoạn văn ➜ Tìm nhân vật & việc làm ➜ Rút ra bài học tốt!",
            "questions": [
              {
                "id": "tieng-viet-2-15-doc-hieu-truyen-ngan-q1",
                "type": "multiple-choice",
                "prompt": "Đọc câu chuyện trong bài học: Khi lỡ tay làm vỡ lọ hoa của mẹ, bạn Nam đã làm gì?",
                "visual": "🏺👦🙏",
                "options": [
                  "Đổ lỗi cho chú mèo trong nhà",
                  "Giấu mảnh vỡ đi và im lặng",
                  "Dũng cảm khoanh tay nhận lỗi và xin lỗi mẹ",
                  "Chạy sang nhà bạn chơi"
                ],
                "correctIndex": 2,
                "hint": "Xem lại đoạn truyện mẫu trong khung bài học.",
                "explanation": "Nam đã dũng cảm khoanh tay nhận lỗi và xin lỗi mẹ."
              },
              {
                "id": "tieng-viet-2-15-doc-hieu-truyen-ngan-q2",
                "type": "multiple-choice",
                "prompt": "Qua việc làm của bạn Nam trong câu chuyện trên, em thấy Nam là cậu bé có đức tính gì?",
                "visual": "🌟 Đức tính đáng khen",
                "options": [
                  "Trung thực (thật thà) và dũng cảm nhận lỗi",
                  "Nhút nhát và lười biếng",
                  "Kiêu ngạo",
                  "Ích kỷ"
                ],
                "correctIndex": 0,
                "hint": "Người dám nói sự thật và nhận lỗi khi làm sai là người như thế nào?",
                "explanation": "Nam là cậu bé trung thực (thật thà) và dũng cảm biết nhận lỗi."
              },
              {
                "id": "tieng-viet-2-15-doc-hieu-truyen-ngan-q3",
                "type": "multiple-choice",
                "prompt": "Đọc đoạn văn: \"Thấy bà nội bị ho, Mai rót một cốc nước ấm bưng đến mời bà bằng hai tay.\" Việc làm của Mai thể hiện điều gì?",
                "visual": "👧🍵👵",
                "options": [
                  "Mai rất ham chơi",
                  "Mai rất hiếu thảo, lễ phép và biết quan tâm đến bà",
                  "Mai đang tập làm bài toán",
                  "Mai muốn đi dạo công viên"
                ],
                "correctIndex": 1,
                "hint": "Bưng nước bằng hai tay mời bà khi bà bị ốm.",
                "explanation": "Việc làm của Mai thể hiện lòng hiếu thảo, lễ phép và sự quan tâm tới bà nội."
              },
              {
                "id": "tieng-viet-2-15-doc-hieu-truyen-ngan-q4",
                "type": "multiple-choice",
                "prompt": "Trong câu chuyện \"Rùa và Thỏ\", vì sao bạn Rùa đi chậm mà lại thắng cuộc thi chạy?",
                "visual": "🐢🏁🐇",
                "options": [
                  "Vì Rùa có cánh biết bay",
                  "Vì Rùa kiên trì, cố gắng không bỏ cuộc, còn Thỏ chủ quan ham chơi",
                  "Vì đường chạy của Rùa ngắn hơn",
                  "Vì Rùa đi bằng xe đạp"
                ],
                "correctIndex": 1,
                "hint": "Thỏ kiêu ngạo dừng lại ngủ và hái hoa, còn Rùa bước đi bền bỉ tới đích.",
                "explanation": "Rùa chiến thắng nhờ lòng kiên trì, bền bỉ, còn Thỏ thua vì chủ quan, kiêu ngạo."
              },
              {
                "id": "tieng-viet-2-15-doc-hieu-truyen-ngan-q5",
                "type": "multiple-choice",
                "prompt": "Khi nhận được quà hoặc sự giúp đỡ từ người khác, em cần nói lời gì?",
                "visual": "🎁😊🙏",
                "options": [
                  "Nói lời \"Xin lỗi\"",
                  "Không cần nói gì cả",
                  "Lễ phép nói lời \"Cháu/Em cảm ơn ạ!\"",
                  "Đòi thêm món quà khác"
                ],
                "correctIndex": 2,
                "hint": "Lời nói thể hiện sự biết ơn và lịch sự.",
                "explanation": "Khi được tặng quà hoặc giúp đỡ, em cần lễ phép nói lời cảm ơn."
              }
            ]
          }
        ]
      },
      {
        "id": "khoa-hoc-2",
        "name": "Tự nhiên & Xã hội",
        "icon": "🌱",
        "color": "#2ECC71",
        "topics": [
          {
            "id": "khoa-hoc-2-01-cac-the-he-gia-dinh",
            "lessonNo": 36,
            "title": "Các thế hệ trong gia đình",
            "icon": "👨‍👩‍👧‍👦",
            "description": "Tìm hiểu gia đình hai thế hệ, ba thế hệ và sự quan tâm giữa các thành viên!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>👨‍👩‍👧‍👦 1. Các thế hệ trong gia đình</h3>\n  <p>Trong mỗi gia đình có những người ở các lứa tuổi khác nhau cùng chung sống, tạo thành các <strong>thế hệ</strong>.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>👪 <strong>Gia đình 2 thế hệ</strong>: Bố mẹ (thế hệ 1) và các con (thế hệ 2)</div>\n    <div>👴👵👨👩👧👦 <strong>Gia đình 3 thế hệ</strong>: Ông bà (thế hệ 1), bố mẹ (thế hệ 2), con cháu (thế hệ 3)</div>\n  </div>\n  <ul>\n    <li>Ông bà là thế hệ thứ nhất (cao tuổi nhất)</li>\n    <li>Bố mẹ là thế hệ thứ hai</li>\n    <li>Anh chị em và bé là thế hệ thứ ba (nhỏ tuổi nhất)</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Kính trên nhường dưới: lễ phép với ông bà cha mẹ, nhường nhịn anh chị em!\n  </div>\n</div>\n",
            "visualAid": "👴👵 Thế hệ 1 (Ông bà) ➜ 👨👩 Thế hệ 2 (Bố mẹ) ➜ 👧👦 Thế hệ 3 (Con cháu)",
            "questions": [
              {
                "id": "khoa-hoc-2-01-cac-the-he-gia-dinh-q1",
                "type": "multiple-choice",
                "prompt": "Gia đình gồm bố, mẹ và các con cùng chung sống được gọi là gia đình mấy thế hệ?",
                "visual": "👨👩 + 👧👦 = ? thế hệ",
                "options": [
                  "1 thế hệ",
                  "2 thế hệ",
                  "3 thế hệ",
                  "4 thế hệ"
                ],
                "correctIndex": 1,
                "hint": "Bố mẹ là 1 thế hệ, các con là 1 thế hệ.",
                "explanation": "Gia đình gồm bố mẹ và các con là gia đình 2 thế hệ."
              },
              {
                "id": "khoa-hoc-2-01-cac-the-he-gia-dinh-q2",
                "type": "multiple-choice",
                "prompt": "Trong gia đình 3 thế hệ (gồm ông bà, bố mẹ và các con), ai thuộc thế hệ thứ nhất?",
                "visual": "👴👵 👨👩 👧👦",
                "options": [
                  "Các con (cháu)",
                  "Bố mẹ",
                  "Ông bà",
                  "Bạn bè ở lớp"
                ],
                "correctIndex": 2,
                "hint": "Thế hệ lớn tuổi nhất, sinh ra bố hoặc mẹ.",
                "explanation": "Ông bà thuộc thế hệ thứ nhất trong gia đình 3 thế hệ."
              },
              {
                "id": "khoa-hoc-2-01-cac-the-he-gia-dinh-q3",
                "type": "multiple-choice",
                "prompt": "Trong gia đình 3 thế hệ, bản thân em và anh chị em ruột thuộc thế hệ thứ mấy?",
                "visual": "👧👦 Con cháu trong nhà",
                "options": [
                  "Thế hệ thứ nhất",
                  "Thế hệ thứ hai",
                  "Thế hệ thứ ba",
                  "Thế hệ thứ tư"
                ],
                "correctIndex": 2,
                "hint": "Ông bà là 1, bố mẹ là 2, các con cháu là...",
                "explanation": "Các con (cháu) thuộc thế hệ thứ ba."
              },
              {
                "id": "khoa-hoc-2-01-cac-the-he-gia-dinh-q4",
                "type": "multiple-choice",
                "prompt": "Em nên làm gì để thể hiện sự kính trọng và yêu thương ông bà, bố mẹ?",
                "visual": "👧💖👴👵",
                "options": [
                  "Lễ phép chào hỏi, vâng lời và phụ giúp việc nhà vừa sức",
                  "Đòi mua thật nhiều đồ chơi đắt tiền",
                  "Chỉ mải xem ti vi không giúp đỡ ai",
                  "Cãi lời khi người lớn nhắc nhở"
                ],
                "correctIndex": 0,
                "hint": "Những việc làm ngoan ngoãn của người con, người cháu hiếu thảo.",
                "explanation": "Em nên lễ phép, vâng lời và làm những việc nhà vừa sức để giúp ông bà, bố mẹ."
              },
              {
                "id": "khoa-hoc-2-01-cac-the-he-gia-dinh-q5",
                "type": "multiple-choice",
                "prompt": "Vào ngày nghỉ cuối tuần, hoạt động nào giúp gia đình thêm gắn kết và vui vẻ?",
                "visual": "🏡👨‍👩‍👧‍👦🎉",
                "options": [
                  "Mỗi người đóng cửa ở riêng một phòng",
                  "Cả nhà cùng dọn dẹp nhà cửa, nấu ăn và trò chuyện ấm áp",
                  "Tranh giành điều khiển ti vi với em nhỏ",
                  "Bỏ bữa cơm gia đình"
                ],
                "correctIndex": 1,
                "hint": "Cùng nhau chia sẻ công việc và trò chuyện.",
                "explanation": "Cùng nhau dọn nhà, nấu ăn và trò chuyện giúp gia đình luôn đầm ấm, hạnh phúc."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-02-nghe-nghiep-nguoi-lon",
            "lessonNo": 37,
            "title": "Nghề nghiệp của người lớn quanh em",
            "icon": "👩‍⚕️",
            "description": "Tìm hiểu công việc và ích lợi của các nghề nghiệp trong xã hội!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>👩‍⚕️ 2. Các nghề nghiệp trong xã hội</h3>\n  <p>Mỗi nghề nghiệp chân chính đều mang lại lợi ích cho cộng đồng và rất đáng trân trọng.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>👩‍🏫 <strong>Giáo viên</strong>: dạy học | 👨‍⚕️ <strong>Bác sĩ</strong>: khám và chữa bệnh</div>\n    <div>👨‍🌾 <strong>Nông dân</strong>: trồng lúa, rau quả | 👷 <strong>Công nhân / Kỹ sư</strong>: xây dựng, sản xuất | 🚒 <strong>Lính cứu hỏa</strong>: chữa cháy, cứu người</div>\n  </div>\n  <ul>\n    <li>Có nghề hưởng lương, có nghề thiện nguyện (tình nguyện viên giúp đỡ cộng đồng không nhận lương)</li>\n    <li>Mọi nghề nghiệp có ích cho xã hội đều cao quý như nhau</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Dù làm nghề gì, miễn giúp ích cho mọi người và xã hội thì đều đáng quý!\n  </div>\n</div>\n",
            "visualAid": "👩‍🏫 Dạy học | 👨‍⚕️ Chữa bệnh | 👨‍🌾 Trồng lúa | 👷 Xây nhà",
            "questions": [
              {
                "id": "khoa-hoc-2-02-nghe-nghiep-nguoi-lon-q1",
                "type": "multiple-choice",
                "prompt": "Ai là người khám bệnh, kê đơn thuốc và chăm sóc sức khỏe cho bệnh nhân ở bệnh viện?",
                "visual": "🏥🩺💊",
                "options": [
                  "Thợ may",
                  "Bác sĩ và y tá",
                  "Kiến trúc sư",
                  "Đầu bếp"
                ],
                "correctIndex": 1,
                "hint": "Người mặc áo blouse trắng làm việc tại bệnh viện.",
                "explanation": "Bác sĩ và y tá là người khám, chữa bệnh và chăm sóc bệnh nhân."
              },
              {
                "id": "khoa-hoc-2-02-nghe-nghiep-nguoi-lon-q2",
                "type": "multiple-choice",
                "prompt": "Bác nông dân làm công việc gì để giúp ích cho mọi người?",
                "visual": "👨‍🌾🌾🥬",
                "options": [
                  "Trồng lúa, rau củ quả và chăn nuôi tạo ra lương thực, thực phẩm",
                  "Lái máy bay trên bầu trời",
                  "Chữa cháy khi có hỏa hoạn",
                  "Thiết kế phần mềm máy tính"
                ],
                "correctIndex": 0,
                "hint": "Hạt gạo trắng và rau xanh trên mâm cơm từ đâu mà có?",
                "explanation": "Bác nông dân trồng lúa, rau quả và chăn nuôi để cung cấp lương thực, thực phẩm."
              },
              {
                "id": "khoa-hoc-2-02-nghe-nghiep-nguoi-lon-q3",
                "type": "multiple-choice",
                "prompt": "Khi xảy ra đám cháy (hỏa hoạn), những người làm nghề gì sẽ đến dập lửa và cứu người?",
                "visual": "🚒🔥💦",
                "options": [
                  "Thợ cắt tóc",
                  "Chú cảnh sát phòng cháy chữa cháy (lính cứu hỏa)",
                  "Nhân viên bán hàng",
                  "Hướng dẫn viên du lịch"
                ],
                "correctIndex": 1,
                "hint": "Những chiến sĩ đi xe cứu hỏa màu đỏ.",
                "explanation": "Cảnh sát phòng cháy chữa cháy (lính cứu hỏa) dập lửa và cứu người khi có hỏa hoạn."
              },
              {
                "id": "khoa-hoc-2-02-nghe-nghiep-nguoi-lon-q4",
                "type": "multiple-choice",
                "prompt": "Công việc nào dưới đây là công việc thiện nguyện (tự nguyện giúp đỡ cộng đồng, không nhận tiền công)?",
                "visual": "🤝💚🌱",
                "options": [
                  "Tình nguyện nhặt rác làm sạch bãi biển, phát cơm từ thiện cho người nghèo",
                  "Bán hàng ở siêu thị để lấy tiền lãi",
                  "Làm công nhân trong nhà máy hưởng lương",
                  "Kinh doanh cửa hàng quần áo"
                ],
                "correctIndex": 0,
                "hint": "Hoạt động xuất phát từ lòng nhân ái, không vì tiền lương.",
                "explanation": "Nhặt rác bảo vệ môi trường hay phát cơm từ thiện là công việc thiện nguyện vì cộng đồng."
              },
              {
                "id": "khoa-hoc-2-02-nghe-nghiep-nguoi-lon-q5",
                "type": "multiple-choice",
                "prompt": "Chúng ta cần có thái độ như thế nào đối với những cô chú công nhân quét rác giữ đường phố sạch đẹp?",
                "visual": "🧹🚮🌳",
                "options": [
                  "Xả rác bừa bãi ra đường",
                  "Kính trọng, biết ơn và bỏ rác đúng nơi quy định để giúp cô chú đỡ vất vả",
                  "Trêu chọc cô chú",
                  "Không quan tâm"
                ],
                "correctIndex": 1,
                "hint": "Nhờ có cô chú lao công mà phố phường luôn sạch sẽ.",
                "explanation": "Ta cần kính trọng, biết ơn cô chú lao công và bỏ rác đúng nơi quy định."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-03-an-toan-ve-sinh-truong-hoc",
            "lessonNo": 38,
            "title": "An toàn và giữ vệ sinh trường học",
            "icon": "🏫",
            "description": "Phòng tránh nguy hiểm và giữ gìn trường lớp luôn xanh - sạch - đẹp!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🏫 3. Giữ trường học an toàn và sạch đẹp</h3>\n  <p>Khi học tập và vui chơi ở trường, em cần biết phòng tránh các trò chơi nguy hiểm và giữ vệ sinh chung.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>✅ <strong>An toàn</strong>: xếp hàng ngay ngắn, chơi nhảy dây, đá cầu ở sân bằng phẳng</div>\n    <div>⚠️ <strong>Nguy hiểm cần tránh</strong>: trèo cây, trượt tay vịn cầu thang, chạy đuổi nhau ở hành lang, nghịch ổ điện</div>\n  </div>\n  <ul>\n    <li>Giữ vệ sinh: bỏ rác vào thùng, trực nhật lớp, chăm sóc bồn hoa cây cảnh</li>\n    <li>Đi vệ sinh đúng nơi quy định và dội nước sạch sẽ, rửa tay bằng xà phòng</li>\n    <li>Báo ngay cho thầy cô khi thấy vật sắc nhọn hoặc thiết bị hỏng</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Không trèo cây, không trượt cầu thang; rác bỏ vào thùng cho trường sạch đẹp!\n  </div>\n</div>\n",
            "visualAid": "✅ Bỏ rác vào thùng, chăm cây | 🚫 Không trèo cây, không trượt lan can",
            "questions": [
              {
                "id": "khoa-hoc-2-03-an-toan-ve-sinh-truong-hoc-q1",
                "type": "multiple-choice",
                "prompt": "Hoạt động nào trong giờ ra chơi là AN TOÀN cho em và các bạn?",
                "visual": "🏫🤸‍♀️",
                "options": [
                  "Trèo lên cành cây phượng cao trên sân trường",
                  "Trượt trên tay vịn lan can cầu thang",
                  "Chơi nhảy dây, đá cầu hoặc đọc sách ở góc sân bằng phẳng",
                  "Cầm que nhọn đấu kiếm với nhau"
                ],
                "correctIndex": 2,
                "hint": "Chọn trò chơi lành mạnh, không có nguy cơ té ngã hay bị thương.",
                "explanation": "Chơi nhảy dây, đá cầu, đọc sách ở nơi bằng phẳng là hoạt động vui chơi an toàn."
              },
              {
                "id": "khoa-hoc-2-03-an-toan-ve-sinh-truong-hoc-q2",
                "type": "multiple-choice",
                "prompt": "Vì sao chúng ta KHÔNG được chạy rượt đuổi nhau trên cầu thang hoặc hành lang tầng cao?",
                "visual": "⚠️🪜🏃",
                "options": [
                  "Vì dễ bị vấp ngã, xô đẩy nhau gây chấn thương nguy hiểm",
                  "Vì làm giày bị mòn nhanh",
                  "Vì cầu thang chỉ dùng để ngồi học",
                  "Vì sẽ bị đói bụng"
                ],
                "correctIndex": 0,
                "hint": "Cầu thang có nhiều bậc cứng và cao.",
                "explanation": "Chạy đuổi nhau ở cầu thang rất dễ trượt ngã gây chấn thương cho bản thân và bạn bè."
              },
              {
                "id": "khoa-hoc-2-03-an-toan-ve-sinh-truong-hoc-q3",
                "type": "multiple-choice",
                "prompt": "Việc làm nào giúp giữ gìn trường lớp luôn xanh - sạch - đẹp?",
                "visual": "🧹🗑️🌱",
                "options": [
                  "Vẽ bậy lên mặt bàn và tường lớp học",
                  "Vứt vỏ hộp sữa xuống gầm bàn",
                  "Bỏ rác đúng vào thùng rác và tham gia tưới cây, chăm sóc bồn hoa",
                  "Bẻ cành, hái hoa trong sân trường"
                ],
                "correctIndex": 2,
                "hint": "Hành động bảo vệ cây xanh và giữ lớp học sạch sẽ.",
                "explanation": "Bỏ rác đúng nơi quy định và chăm sóc cây hoa giúp trường luôn xanh - sạch - đẹp."
              },
              {
                "id": "khoa-hoc-2-03-an-toan-ve-sinh-truong-hoc-q4",
                "type": "multiple-choice",
                "prompt": "Sau khi đi vệ sinh ở trường xong, em cần làm gì?",
                "visual": "🚽🚰🧼",
                "options": [
                  "Chạy ngay về lớp không cần xả nước",
                  "Xả nước sạch sẽ và rửa tay bằng xà phòng với nước sạch",
                  "Vứt giấy ra sàn nhà",
                  "Mở vòi nước chảy tràn ngập sàn"
                ],
                "correctIndex": 1,
                "hint": "Giữ nhà vệ sinh chung sạch sẽ và giữ đôi tay không có vi khuẩn.",
                "explanation": "Em cần xả nước sạch sẽ, khóa vòi nước và rửa tay bằng xà phòng."
              },
              {
                "id": "khoa-hoc-2-03-an-toan-ve-sinh-truong-hoc-q5",
                "type": "multiple-choice",
                "prompt": "Nếu phát hiện dây điện bị đứt hoặc mảnh kính vỡ ở sân trường, em nên làm gì?",
                "visual": "⚠️🔌🪟",
                "options": [
                  "Lấy tay chạm thử vào dây điện hoặc nhặt mảnh kính chơi",
                  "Đứng tránh xa, cảnh báo các bạn và báo ngay cho thầy cô giáo hoặc bác bảo vệ",
                  "Rủ các bạn lại gần xem",
                  "Im lặng bỏ đi không nói với ai"
                ],
                "correctIndex": 1,
                "hint": "Tránh xa vật nguy hiểm và nhờ người lớn xử lý.",
                "explanation": "Em cần tránh xa vật nguy hiểm, nhắc các bạn không lại gần và báo ngay cho thầy cô."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-04-mua-ban-hang-hoa",
            "lessonNo": 39,
            "title": "Hoạt động mua bán & trao đổi hàng hóa",
            "icon": "🛒",
            "description": "Tìm hiểu chợ, siêu thị, các loại hàng hóa thiết yếu và cách chọn hàng tốt!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🛒 4. Mua bán hàng hóa ở chợ và siêu thị</h3>\n  <p>Hằng ngày, mọi người mua bán hàng hóa ở <strong>chợ, cửa hàng tạp hóa, nhà sách, siêu thị</strong> để phục vụ cuộc sống.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🥬 <strong>Thực phẩm tươi sạch</strong>: rau tươi xanh, thịt cá không ôi thiu, sữa còn hạn sử dụng</div>\n    <div>🏷️ Ở siêu thị, hàng hóa được xếp theo từng quầy và có <strong>ghi giá tiền, hạn sử dụng</strong> rõ ràng</div>\n  </div>\n  <ul>\n    <li>Hàng hóa thiết yếu: lương thực, thực phẩm, quần áo, đồ dùng học tập, thuốc chữa bệnh</li>\n    <li>Khi mua hàng cần xem kỹ: <strong>nguồn gốc, hạn sử dụng, bao bì nguyên vẹn</strong></li>\n    <li>Xếp hàng lịch sự khi thanh toán và mang túi vải để giảm túi ni-lông</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Chọn thực phẩm tươi sạch, xem kỹ hạn sử dụng và xếp hàng văn minh khi tính tiền!\n  </div>\n</div>\n",
            "visualAid": "🛒 Siêu thị / Chợ ➜ Xem hạn sử dụng 📅 ➜ Xếp hàng thanh toán 💳",
            "questions": [
              {
                "id": "khoa-hoc-2-04-mua-ban-hang-hoa-q1",
                "type": "multiple-choice",
                "prompt": "Khi đi siêu thị mua một hộp sữa hoặc gói bánh, em cần kiểm tra thông tin nào trên bao bì để đảm bảo an toàn sức khỏe?",
                "visual": "🥛🍪📅",
                "options": [
                  "Chỉ cần nhìn hình vẽ đẹp bên ngoài",
                  "Ngày sản xuất, hạn sử dụng và bao bì còn nguyên vẹn, không bị phồng rách",
                  "Chỉ chọn hộp to nhất mà không cần xem chữ",
                  "Màu sắc của chiếc túi đựng"
                ],
                "correctIndex": 1,
                "hint": "Thực phẩm quá hạn sử dụng hoặc rách bao bì sẽ bị hỏng, gây đau bụng.",
                "explanation": "Cần xem kỹ ngày sản xuất, hạn sử dụng và kiểm tra bao bì còn nguyên vẹn."
              },
              {
                "id": "khoa-hoc-2-04-mua-ban-hang-hoa-q2",
                "type": "multiple-choice",
                "prompt": "Khi chọn mua rau củ quả ở chợ cùng mẹ, ta nên chọn loại như thế nào?",
                "visual": "🥬🍅🥕",
                "options": [
                  "Rau củ tươi xanh, không bị dập nát, không héo úa hay mốc",
                  "Rau đã úa vàng và có mùi lạ",
                  "Quả bị thối một nửa",
                  "Củ đã mọc mầm xanh và mềm nhũn"
                ],
                "correctIndex": 0,
                "hint": "Rau quả tươi mới giàu dinh dưỡng và an toàn.",
                "explanation": "Nên chọn rau củ quả tươi, lành lặn, không dập nát hay héo mốc."
              },
              {
                "id": "khoa-hoc-2-04-mua-ban-hang-hoa-q3",
                "type": "multiple-choice",
                "prompt": "Ở siêu thị, khi đến quầy thu ngân để trả tiền mua hàng, em và người lớn nên làm gì?",
                "visual": "🧾🧍‍♂️🧍‍♀️",
                "options": [
                  "Chen lấn, xô đẩy để được tính tiền trước",
                  "Xếp hàng theo thứ tự, chờ đến lượt mình một cách lịch sự",
                  "Bóc bánh ra ăn hết trước khi tính tiền",
                  "Chạy nhảy khắp quầy thu ngân"
                ],
                "correctIndex": 1,
                "hint": "Nếp sống văn minh nơi công cộng.",
                "explanation": "Khi thanh toán ở siêu thị, mọi người cần xếp hàng trật tự chờ đến lượt."
              },
              {
                "id": "khoa-hoc-2-04-mua-ban-hang-hoa-q4",
                "type": "multiple-choice",
                "prompt": "Nhóm hàng hóa nào dưới đây là đồ dùng học tập được bán ở hiệu sách?",
                "visual": "📚✏️📏",
                "options": [
                  "Cá chép, thịt lợn, rau muống",
                  "Sách giáo khoa, vở ô li, bút chì, thước kẻ",
                  "Nồi cơm điện, bếp ga, tủ lạnh",
                  "Xăng, dầu nhớt, lốp xe"
                ],
                "correctIndex": 1,
                "hint": "Những món đồ phục vụ việc học của em ở trường.",
                "explanation": "Sách giáo khoa, vở ô li, bút chì, thước kẻ là hàng hóa đồ dùng học tập."
              },
              {
                "id": "khoa-hoc-2-04-mua-ban-hang-hoa-q5",
                "type": "multiple-choice",
                "prompt": "Để góp phần bảo vệ môi trường khi đi chợ hoặc siêu thị, gia đình em nên mang theo vật dụng gì để đựng hàng?",
                "visual": "🛍️🌍💚",
                "options": [
                  "Xin thật nhiều túi ni-lông dùng một lần rồi vứt đi",
                  "Mang theo làn đi chợ hoặc túi vải dùng được nhiều lần",
                  "Không đựng vào đâu cả, cầm散 trên tay",
                  "Vứt vỏ hộp ngay trên đường về"
                ],
                "correctIndex": 1,
                "hint": "Túi ni-lông rất khó phân hủy, gây ô nhiễm môi trường.",
                "explanation": "Mang theo làn hoặc túi vải dùng nhiều lần giúp hạn chế rác thải nhựa, bảo vệ môi trường."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-05-an-toan-giao-thong-bien-bao",
            "lessonNo": 40,
            "title": "An toàn giao thông & Biển báo đường bộ",
            "icon": "🚦",
            "description": "Nhận biết đèn tín hiệu, các nhóm biển báo giao thông và quy tắc đi đường an toàn!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🚦 5. Biển báo đường bộ & An toàn giao thông</h3>\n  <p>Chấp hành tín hiệu đèn và biển báo giao thông giúp mọi người đi đường an toàn.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🚦 <strong>Đèn giao thông</strong>: Đỏ = dừng lại | Vàng = đi chậm, chuẩn bị dừng | Xanh = được đi</div>\n    <div>🛑 <strong>Biển báo cấm</strong>: hình tròn, viền đỏ, nền trắng | ⚠️ <strong>Biển cảnh báo nguy hiểm</strong>: hình tam giác vàng, viền đỏ | 🔵 <strong>Biển chỉ dẫn / hiệu lệnh</strong>: màu xanh</div>\n  </div>\n  <ul>\n    <li>Đi bộ trên vỉa hè, sang đường đúng vạch kẻ trắng (vạch ngựa vằn) khi đèn cho người đi bộ màu xanh</li>\n    <li>Ngồi trên xe máy phải <strong>đội mũ bảo hiểm cài quai đúng quy cách</strong></li>\n    <li>Không thò đầu, thò tay ra ngoài cửa sổ khi đi ô tô, xe buýt</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Tròn viền đỏ là biển cấm; tam giác vàng là biển nguy hiểm; xanh dương là biển chỉ dẫn!\n  </div>\n</div>\n",
            "visualAid": "🛑 Tròn viền đỏ: CẤM | ⚠️ Tam giác vàng: NGUY HIỂM | 🔵 Xanh: CHỈ DẪN",
            "questions": [
              {
                "id": "khoa-hoc-2-05-an-toan-giao-thong-bien-bao-q1",
                "type": "multiple-choice",
                "prompt": "Biển báo giao thông có dạng HÌNH TRÒN, VIỀN MÀU ĐỎ, nền trắng thuộc nhóm biển báo nào?",
                "visual": "⭕🛑 Hình tròn viền đỏ",
                "options": [
                  "Biển báo cấm",
                  "Biển báo nguy hiểm",
                  "Biển chỉ dẫn",
                  "Biển quảng cáo"
                ],
                "correctIndex": 0,
                "hint": "Màu đỏ hình tròn báo hiệu điều không được làm.",
                "explanation": "Biển hình tròn, viền đỏ, nền trắng là biển báo cấm."
              },
              {
                "id": "khoa-hoc-2-05-an-toan-giao-thong-bien-bao-q2",
                "type": "multiple-choice",
                "prompt": "Biển báo giao thông có dạng HÌNH TAM GIÁC ĐỀU, nền màu vàng, viền đỏ là loại biển báo gì?",
                "visual": "⚠️ Tam giác vàng viền đỏ",
                "options": [
                  "Biển chỉ dẫn nơi đỗ xe",
                  "Biển báo nguy hiểm (cảnh báo trước nguy hiểm trên đường)",
                  "Biển báo hết lệnh cấm",
                  "Biển tên đường phố"
                ],
                "correctIndex": 1,
                "hint": "Nhắc người đi đường chú ý cẩn thận vì phía trước có nguy hiểm.",
                "explanation": "Biển hình tam giác nền vàng, viền đỏ là biển báo nguy hiểm."
              },
              {
                "id": "khoa-hoc-2-05-an-toan-giao-thong-bien-bao-q3",
                "type": "multiple-choice",
                "prompt": "Khi được bố mẹ chở bằng xe máy đến trường, em bắt buộc phải làm gì để đảm bảo an toàn?",
                "visual": "🛵🪖👧",
                "options": [
                  "Đứng lên yên xe phía sau",
                  "Đội mũ bảo hiểm vừa đầu, cài quai chắc chắn và ngồi ngay ngắn",
                  "Cầm ô xòe ra khi xe đang chạy",
                  "Nhắm mắt buông cả hai tay"
                ],
                "correctIndex": 1,
                "hint": "Vật dụng bảo vệ đầu khi tham gia giao thông bằng xe máy.",
                "explanation": "Khi ngồi trên xe máy, em phải đội mũ bảo hiểm cài quai đúng quy cách và ôm chắc người lái."
              },
              {
                "id": "khoa-hoc-2-05-an-toan-giao-thong-bien-bao-q4",
                "type": "multiple-choice",
                "prompt": "Khi đi trên xe buýt hoặc ô tô, hành vi nào dưới đây là NGUY HIỂM và không được làm?",
                "visual": "🚌🚫",
                "options": [
                  "Ngồi ngay ngắn và thắt dây an toàn",
                  "Thò đầu hoặc thò tay ra ngoài cửa sổ khi xe đang chạy",
                  "Giữ trật tự trên xe",
                  "Chờ xe dừng hẳn mới bước xuống"
                ],
                "correctIndex": 1,
                "hint": "Xe khác đi ngược chiều có thể va quệt nếu thò tay/đầu ra ngoài.",
                "explanation": "Không được thò đầu, thò tay ra ngoài cửa sổ xe đang chạy vì rất nguy hiểm."
              },
              {
                "id": "khoa-hoc-2-05-an-toan-giao-thong-bien-bao-q5",
                "type": "multiple-choice",
                "prompt": "Người đi bộ cần qua đường ở đâu để đảm bảo an toàn?",
                "visual": "🚶‍♂️🦓🚦",
                "options": [
                  "Chạy băng qua bất kỳ chỗ nào có nhiều xe đang phóng nhanh",
                  "Đi trên vạch kẻ đường dành cho người đi bộ (hoặc cầu vượt) và tuân theo đèn tín hiệu",
                  "Trèo qua dải phân cách giữa đường cao tốc",
                  "Vừa bịt mắt vừa chạy qua đường"
                ],
                "correctIndex": 1,
                "hint": "Vạch sơn trắng sọc như lưng ngựa vằn trên mặt đường.",
                "explanation": "Người đi bộ phải qua đường tại vạch kẻ dành cho người đi bộ (hoặc cầu vượt/hầm đi bộ) khi đèn xanh."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-06-moi-truong-song-thuc-vat",
            "lessonNo": 41,
            "title": "Môi trường sống của thực vật (trên cạn & dưới nước)",
            "icon": "🌿",
            "description": "Phân biệt cây sống trên cạn và cây sống dưới nước quanh ta!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🌿 6. Cây sống trên cạn và cây sống dưới nước</h3>\n  <p>Thực vật (cây cối) có thể sống ở khắp nơi trên Trái Đất, chia làm hai môi trường chính: <strong>trên cạn</strong> và <strong>dưới nước</strong>.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🌳 <strong>Cây sống trên cạn</strong>: cây bàng, cây phượng, cây xoài, cây thông, cây lúa, cây ngô, xương rồng</div>\n    <div>🪷 <strong>Cây sống dưới nước</strong>: hoa sen, hoa súng, bèo lục bình (bèo tây), rong đuôi chó</div>\n  </div>\n  <ul>\n    <li>Cây trên cạn có rễ bám sâu vào đất để hút nước và chất dinh dưỡng</li>\n    <li>Cây dưới nước có loài rễ bám bùn đáy hồ (sen, súng), có loài trôi nổi trên mặt nước (bèo)</li>\n    <li>Mỗi loài cây đều thích nghi với môi trường sống của nó</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Xoài, bàng, thông mọc trên đất (trên cạn); sen, súng, bèo sống ở ao hồ (dưới nước)!\n  </div>\n</div>\n",
            "visualAid": "🌳 Trên cạn: bàng, xoài, thông | 🪷 Dưới nước: sen, súng, bèo",
            "questions": [
              {
                "id": "khoa-hoc-2-06-moi-truong-song-thuc-vat-q1",
                "type": "multiple-choice",
                "prompt": "Loài cây nào dưới đây sống ở môi trường DƯỚI NƯỚC (trong ao, hồ, đầm)?",
                "visual": "🪷💧",
                "options": [
                  "Cây phượng vĩ",
                  "Cây hoa sen",
                  "Cây mít",
                  "Cây thông"
                ],
                "correctIndex": 1,
                "hint": "Loài hoa nở hồng thơm ngát trong đầm nước mùa hè.",
                "explanation": "Cây hoa sen sống ở môi trường dưới nước (trong ao, hồ, đầm)."
              },
              {
                "id": "khoa-hoc-2-06-moi-truong-song-thuc-vat-q2",
                "type": "multiple-choice",
                "prompt": "Nhóm cây nào dưới đây gồm toàn các loài cây sống TRÊN CẠN?",
                "visual": "🌳🍊🌲",
                "options": [
                  "Cây cam, cây bàng, cây xoài, cây thông",
                  "Hoa sen, hoa súng, rong đuôi chó",
                  "Bèo cái, bèo lục bình, hoa súng",
                  "Rong biển, tảo biển, bèo tấm"
                ],
                "correctIndex": 0,
                "hint": "Những cây mọc trên đất trong vườn, sân trường và trên đồi.",
                "explanation": "Cây cam, cây bàng, cây xoài, cây thông đều là cây sống trên cạn."
              },
              {
                "id": "khoa-hoc-2-06-moi-truong-song-thuc-vat-q3",
                "type": "multiple-choice",
                "prompt": "Cây bèo lục bình (bèo tây) sống dưới nước có đặc điểm gì?",
                "visual": "🌿🌊",
                "options": [
                  "Mọc trên đỉnh núi đá khô cằn",
                  "Sống trôi nổi trên mặt nước nhờ cuống lá phình to xốp nhẹ",
                  "Chỉ sống được trong sa mạc cát nóng",
                  "Là loài cây gỗ cao hàng chục mét"
                ],
                "correctIndex": 1,
                "hint": "Cuống lá bèo phình to chứa nhiều khí giúp cây nổi trên mặt nước.",
                "explanation": "Bèo lục bình sống trôi nổi trên mặt nước ao hồ, sông ngòi."
              },
              {
                "id": "khoa-hoc-2-06-moi-truong-song-thuc-vat-q4",
                "type": "multiple-choice",
                "prompt": "Loài cây nào có thể sống được ở nơi sa mạc khô hạn ít nước nhờ thân mọng nước và lá biến thành gai?",
                "visual": "🌵☀️",
                "options": [
                  "Cây xương rồng",
                  "Cây hoa súng",
                  "Cây lúa nước",
                  "Cây rong biển"
                ],
                "correctIndex": 0,
                "hint": "Cây có nhiều gai nhọn sống ở vùng cát nóng.",
                "explanation": "Cây xương rồng thích nghi sống trên cạn ở vùng sa mạc khô cằn."
              },
              {
                "id": "khoa-hoc-2-06-moi-truong-song-thuc-vat-q5",
                "type": "multiple-choice",
                "prompt": "Nếu nhổ một cây hoa súng dưới hồ nước đem trồng lên đồi cát khô hạn không có nước, chuyện gì sẽ xảy ra?",
                "visual": "🪷 ➜ 🏜️❓",
                "options": [
                  "Cây hoa súng sẽ héo khô và chết vì không hợp môi trường sống",
                  "Cây sẽ biến thành cây thông",
                  "Cây sẽ mọc cao to như cây đa",
                  "Cây sẽ ra quả táo"
                ],
                "correctIndex": 0,
                "hint": "Cây dưới nước cần môi trường nước để sống.",
                "explanation": "Mỗi loài cây chỉ sống tốt trong môi trường phù hợp; đưa cây dưới nước lên cát khô cây sẽ héo chết."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-07-moi-truong-song-dong-vat",
            "lessonNo": 42,
            "title": "Môi trường sống của động vật",
            "icon": "🐬",
            "description": "Khám phá nơi sinh sống của các loài động vật trên cạn, dưới nước và trên không!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🐬 7. Ngôi nhà tự nhiên của muông thú</h3>\n  <p>Động vật sống ở nhiều môi trường khác nhau: <strong>trên mặt đất, dưới đất, dưới nước</strong> và <strong>bay lượn trên không</strong>.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🦁 <strong>Trên cạn</strong>: hươu, voi, hổ, thỏ, chó, mèo (chim bay trên không và đậu làm tổ trên cây)</div>\n    <div>🐟 <strong>Dưới nước</strong>: cá chép, cá heo, tôm, mực | 🐸 <strong>Vừa trên cạn vừa dưới nước</strong>: ếch, cá sấu, rùa</div>\n  </div>\n  <ul>\n    <li>Động vật sống dưới lòng đất: giun đất, dế mèn, chuột chũi</li>\n    <li>Cá thở bằng mang và bơi bằng vây dưới nước</li>\n    <li>Thú trên cạn có chân để chạy nhảy; chim có cánh để bay</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Cá bơi dưới nước, chim bay trên trời, thú chạy trên rừng, giun đào dưới đất!\n  </div>\n</div>\n",
            "visualAid": "🐘 Trên cạn | 🐟 Dưới nước | 🐦 Bay trên không | 🐸 Lưỡng cư (cạn & nước)",
            "questions": [
              {
                "id": "khoa-hoc-2-07-moi-truong-song-dong-vat-q1",
                "type": "multiple-choice",
                "prompt": "Nhóm động vật nào dưới đây sống hoàn toàn ở môi trường DƯỚI NƯỚC?",
                "visual": "🐟🦐🐬",
                "options": [
                  "Con voi, con hổ, con ngựa",
                  "Cá chép, con tôm, cá heo, con mực",
                  "Con mèo, con gà, chim sẻ",
                  "Con khỉ, con sóc, hươu cao cổ"
                ],
                "correctIndex": 1,
                "hint": "Những con vật bơi lội ở sông, hồ hoặc biển.",
                "explanation": "Cá chép, tôm, cá heo, mực là các loài động vật sống dưới nước."
              },
              {
                "id": "khoa-hoc-2-07-moi-truong-song-dong-vat-q2",
                "type": "multiple-choice",
                "prompt": "Con vật nào dưới đây sống ở trong lòng đất (dưới mặt đất), giúp làm đất tơi xốp?",
                "visual": "🪱🌱",
                "options": [
                  "Con giun đất",
                  "Con đại bàng",
                  "Con cá vàng",
                  "Con hươu sao"
                ],
                "correctIndex": 0,
                "hint": "Loài vật nhỏ sống trong đất ẩm, rất có ích cho cây trồng.",
                "explanation": "Con giun đất sống trong lòng đất và giúp làm đất tơi xốp."
              },
              {
                "id": "khoa-hoc-2-07-moi-truong-song-dong-vat-q3",
                "type": "multiple-choice",
                "prompt": "Loài vật nào có đôi cánh giúp bay lượn trên bầu trời và thường làm tổ trên cành cây?",
                "visual": "🐦🌳☁️",
                "options": [
                  "Con cá trê",
                  "Con chim bồ câu",
                  "Con cua đồng",
                  "Con rùa biển"
                ],
                "correctIndex": 1,
                "hint": "Loài vật có lông vũ và đôi cánh.",
                "explanation": "Chim bồ câu bay lượn trên không và làm tổ trên cành cây."
              },
              {
                "id": "khoa-hoc-2-07-moi-truong-song-dong-vat-q4",
                "type": "multiple-choice",
                "prompt": "Con vật nào dưới đây có thể sống được cả ở TRÊN CẠN và DƯỚI NƯỚC?",
                "visual": "🐸🌿💧",
                "options": [
                  "Con ếch",
                  "Con cá mập",
                  "Con mèo",
                  "Con bò sữa"
                ],
                "correctIndex": 0,
                "hint": "Loài vật kêu \"ộp ộp\" ở bờ ao, vừa bơi dưới nước vừa nhảy trên bờ.",
                "explanation": "Con ếch là loài lưỡng cư, sống được cả ở dưới nước và trên cạn."
              },
              {
                "id": "khoa-hoc-2-07-moi-truong-song-dong-vat-q5",
                "type": "multiple-choice",
                "prompt": "Rừng xanh là môi trường sống tự nhiên của những loài động vật hoang dã nào?",
                "visual": "🌳🦌🐒🐘",
                "options": [
                  "Cá voi, bạch tuộc, sao biển",
                  "Voi, hổ, khỉ, hươu, nai",
                  "Tôm hùm, cá ngừ, sứa biển",
                  "Cá rô, ốc bươu, trai sông"
                ],
                "correctIndex": 1,
                "hint": "Những loài thú rừng sống trên cạn.",
                "explanation": "Rừng xanh là ngôi nhà tự nhiên của voi, hổ, khỉ, hươu, nai và nhiều loài chim thú."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-08-bao-ve-moi-truong-song",
            "lessonNo": 43,
            "title": "Bảo vệ môi trường sống của cây cối và con vật",
            "icon": "🌍",
            "description": "Chung tay bảo vệ rừng, nguồn nước để cây cối và các loài vật sinh sống!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🌍 8. Bảo vệ ngôi nhà của thực vật và động vật</h3>\n  <p>Rừng cây, sông hồ và biển cả là ngôi nhà của muôn loài. Nếu môi trường bị phá hủy hoặc ô nhiễm, cây cối và con vật sẽ không sống được.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🌱 <strong>Việc nên làm</strong>: trồng cây gây rừng, không xả rác xuống sông biển, bảo vệ chim thú</div>\n    <div>🚫 <strong>Việc không được làm</strong>: chặt phá rừng, đốt rừng, săn bắt chim thú hoang dã, đổ rác thải độc hại ra sông hồ</div>\n  </div>\n  <ul>\n    <li>Phá rừng làm mất nơi ở của thú rừng và gây ra lũ lụt, sạt lở đất</li>\n    <li>Rác thải nhựa ở biển làm hại rùa biển, cá heo và các sinh vật biển</li>\n    <li>Mỗi học sinh có thể trồng cây, bỏ rác đúng nơi, không phá tổ chim</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Bảo vệ rừng xanh và nguồn nước sạch cũng chính là bảo vệ cuộc sống của con người!\n  </div>\n</div>\n",
            "visualAid": "🌱 Trồng cây + 🚮 Không xả rác + 🕊️ Không săn bắt chim thú = 🌍 Trái Đất xanh",
            "questions": [
              {
                "id": "khoa-hoc-2-08-bao-ve-moi-truong-song-q1",
                "type": "multiple-choice",
                "prompt": "Điều gì sẽ xảy ra với các loài động vật hoang dã nếu rừng cây bị chặt phá trụi?",
                "visual": "🪓🌳 ➜ 🦌🐒❓",
                "options": [
                  "Các con vật sẽ mất nơi ở, thiếu thức ăn và có nguy cơ biến mất",
                  "Các con vật sẽ vui vẻ hơn",
                  "Cá ở biển sẽ bay lên rừng sống",
                  "Cây cối sẽ tự mọc lại ngay trong 1 phút"
                ],
                "correctIndex": 0,
                "hint": "Rừng là ngôi nhà và nguồn thức ăn của thú rừng.",
                "explanation": "Khi rừng bị tàn phá, động vật hoang dã mất nơi cư trú và nguồn thức ăn."
              },
              {
                "id": "khoa-hoc-2-08-bao-ve-moi-truong-song-q2",
                "type": "multiple-choice",
                "prompt": "Nếu con người xả rác thải nhựa và nước bẩn xuống sông, hồ, biển thì loài vật nào bị ảnh hưởng trực tiếp nhất?",
                "visual": "🚮🌊 ➜ 🐟🐢",
                "options": [
                  "Các loài cá, tôm, rùa biển và sinh vật sống dưới nước",
                  "Con chim đại bàng trên núi cao",
                  "Đồ chơi bằng nhựa trong phòng",
                  "Các đám mây trên trời"
                ],
                "correctIndex": 0,
                "hint": "Những loài vật đang thở và kiếm ăn ngay trong nguồn nước đó.",
                "explanation": "Nguồn nước bị ô nhiễm sẽ làm cá, tôm, rùa biển và các sinh vật dưới nước bị ngộ độc hoặc chết."
              },
              {
                "id": "khoa-hoc-2-08-bao-ve-moi-truong-song-q3",
                "type": "multiple-choice",
                "prompt": "Hành động nào của học sinh góp phần bảo vệ môi trường sống của thực vật và động vật?",
                "visual": "👧🌱🌍",
                "options": [
                  "Ném đá phá tổ chim trên cây",
                  "Bẻ cành cây và giẫm đạp lên thảm cỏ công viên",
                  "Trồng và chăm sóc cây xanh, bỏ rác đúng nơi quy định, không bắt chim non",
                  "Vứt túi ni-lông xuống hồ cá"
                ],
                "correctIndex": 2,
                "hint": "Chọn hành động yêu thiên nhiên và bảo vệ cây cối, con vật.",
                "explanation": "Trồng cây xanh, bỏ rác đúng chỗ và bảo vệ chim chóc là việc làm thiết thực bảo vệ môi trường."
              },
              {
                "id": "khoa-hoc-2-08-bao-ve-moi-truong-song-q4",
                "type": "multiple-choice",
                "prompt": "Khi đi tham quan vườn thú hoặc công viên thiên nhiên, em nên làm gì?",
                "visual": "🦁🦒🏞️",
                "options": [
                  "Ném chai nhựa và túi ni-lông vào chuồng thú",
                  "Giữ vệ sinh chung, không chọc phá thú và không vứt rác vào nơi ở của chúng",
                  "Trèo qua hàng rào bảo vệ",
                  "Hái hết hoa trong công viên mang về"
                ],
                "correctIndex": 1,
                "hint": "Tôn trọng nơi sống của các con vật và giữ an toàn.",
                "explanation": "Khi đi vườn thú, công viên, em cần giữ vệ sinh chung và không chọc phá các con vật."
              },
              {
                "id": "khoa-hoc-2-08-bao-ve-moi-truong-song-q5",
                "type": "multiple-choice",
                "prompt": "Vì sao trồng nhiều cây xanh và bảo vệ rừng lại có lợi cho cả con người và muông thú?",
                "visual": "🌳🌲💚",
                "options": [
                  "Vì cây xanh cho bóng mát, không khí trong lành, giữ đất chống lũ lụt và là ngôi nhà của chim thú",
                  "Vì cây xanh làm trời tối đi",
                  "Vì cây xanh làm tốn diện tích đất",
                  "Vì cây xanh chỉ để làm củi đốt"
                ],
                "correctIndex": 0,
                "hint": "Cây xanh được ví như lá phổi xanh của Trái Đất.",
                "explanation": "Cây xanh cung cấp không khí sạch, ngăn lũ lụt và là môi trường sống của muôn loài."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-09-he-co-xuong",
            "lessonNo": 44,
            "title": "Hệ cơ - xương giúp cơ thể vận động",
            "icon": "🦴",
            "description": "Tìm hiểu bộ xương, hệ cơ, khớp xương và cách ngồi học đúng tư thế!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🦴 9. Cơ và xương giúp em chạy nhảy, vận động</h3>\n  <p>Bên dưới lớp da là <strong>hệ cơ</strong> và <strong>bộ xương</strong>. Cơ và xương phối hợp với nhau giúp cơ thể đứng thẳng và vận động.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🦴 <strong>Bộ xương</strong>: nâng đỡ cơ thể và bảo vệ các cơ quan bên trong (hộp sọ bảo vệ não, lồng ngực bảo vệ tim phổi)</div>\n    <div>💪 <strong>Hệ cơ</strong>: bám vào xương, khi cơ co và duỗi làm xương cử động tại các <strong>khớp xương</strong></div>\n  </div>\n  <ul>\n    <li>Ngồi học đúng tư thế: <strong>lưng thẳng, ngực không tì vào bàn, mắt cách vở 25–30 cm</strong> để không bị cong vẹo cột sống</li>\n    <li>Đeo cặp sách đều bằng cả hai vai, không mang vác vật quá nặng</li>\n    <li>Tập thể dục, uống sữa và ăn đủ chất (can-xi) giúp xương chắc khỏe</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Ngồi học lưng thẳng, đeo cặp hai vai và tập thể dục mỗi ngày để xương chắc khỏe, cao lớn!\n  </div>\n</div>\n",
            "visualAid": "🦴 Bộ xương + 💪 Hệ cơ = 🏃 Vận động | 🪑 Ngồi thẳng lưng bảo vệ cột sống",
            "questions": [
              {
                "id": "khoa-hoc-2-09-he-co-xuong-q1",
                "type": "multiple-choice",
                "prompt": "Cơ quan nào bên trong cơ thể có nhiệm vụ tạo khung nâng đỡ cơ thể và phối hợp với hệ cơ giúp ta vận động?",
                "visual": "🦴💪🏃",
                "options": [
                  "Bộ xương (và các khớp xương)",
                  "Móng tay",
                  "Mái tóc",
                  "Lông mi"
                ],
                "correctIndex": 0,
                "hint": "Phần khung cứng bên trong cơ thể nối với nhau bởi các khớp.",
                "explanation": "Bộ xương tạo khung nâng đỡ cơ thể và phối hợp với hệ cơ giúp chúng ta vận động."
              },
              {
                "id": "khoa-hoc-2-09-he-co-xuong-q2",
                "type": "multiple-choice",
                "prompt": "Khi ngồi viết bài, tư thế nào dưới đây là ĐÚNG để phòng tránh cong vẹo cột sống?",
                "visual": "🪑✍️👧",
                "options": [
                  "Ngồi vẹo hẳn người sang một bên",
                  "Ngồi lưng thẳng, hai chân đặt thoải mái, ngực không tì vào bàn, mắt cách vở khoảng 25–30 cm",
                  "Nằm dài úp mặt sát xuống quyển vở để viết",
                  "Gù lưng cong tròn xuống mặt bàn"
                ],
                "correctIndex": 1,
                "hint": "Giữ cột sống thẳng và khoảng cách mắt với vở hợp lý.",
                "explanation": "Ngồi thẳng lưng, không tì ngực vào bàn, mắt cách vở 25–30 cm giúp bảo vệ cột sống và đôi mắt."
              },
              {
                "id": "khoa-hoc-2-09-he-co-xuong-q3",
                "type": "multiple-choice",
                "prompt": "Khi mang cặp sách đi học, em nên đeo cặp như thế nào để cột sống không bị lệch?",
                "visual": "🎒👧",
                "options": [
                  "Chỉ đeo lệch mãi bên vai phải",
                  "Đeo quai cặp cân đối trên cả hai vai và không mang quá nhiều đồ nặng không cần thiết",
                  "Xách cặp thật nặng bằng một ngón tay",
                  "Đội cặp nặng lên đỉnh đầu"
                ],
                "correctIndex": 1,
                "hint": "Đeo đều hai vai giúp trọng lượng phân bố cân bằng.",
                "explanation": "Đeo cặp cân đối bằng cả hai vai giúp cột sống thẳng, không bị cong vẹo."
              },
              {
                "id": "khoa-hoc-2-09-he-co-xuong-q4",
                "type": "multiple-choice",
                "prompt": "Phần xương nào trong cơ thể tạo thành chiếc lồng vững chắc để bảo vệ tim và phổi?",
                "visual": "🦴❤️🫁",
                "options": [
                  "Xương ngón chân",
                  "Xương lồng ngực (xương sườn và xương ức)",
                  "Xương bàn tay",
                  "Xương cổ tay"
                ],
                "correctIndex": 1,
                "hint": "Phần xương ở vùng ngực bao quanh tim và phổi.",
                "explanation": "Xương lồng ngực bao bọc và bảo vệ tim, phổi ở bên trong."
              },
              {
                "id": "khoa-hoc-2-09-he-co-xuong-q5",
                "type": "multiple-choice",
                "prompt": "Thói quen nào dưới đây giúp hệ cơ và xương của bé phát triển rắn chắc, khỏe mạnh?",
                "visual": "🥛🤸‍♂️☀️",
                "options": [
                  "Ngồi lì một chỗ xem điện thoại cả ngày",
                  "Thường xuyên tập thể dục, vui chơi ngoài trời và ăn uống đủ chất (tôm, cua, cá, sữa...)",
                  "Bỏ bữa sáng và thức thật khuya",
                  "Khuân vác các vật quá nặng so với sức mình"
                ],
                "correctIndex": 1,
                "hint": "Vận động thể thao kết hợp dinh dưỡng giàu can-xi.",
                "explanation": "Tập thể dục đều đặn và ăn uống đủ chất giàu can-xi giúp cơ và xương phát triển khỏe mạnh."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-10-co-quan-ho-hap",
            "lessonNo": 45,
            "title": "Cơ quan hô hấp & hít thở không khí sạch",
            "icon": "🫁",
            "description": "Tìm hiểu mũi, khí quản, hai lá phổi và cách bảo vệ cơ quan hô hấp!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🫁 10. Cơ quan hô hấp giúp cơ thể thở</h3>\n  <p><strong>Cơ quan hô hấp</strong> gồm: <strong>mũi, khí quản, phế quản và hai lá phổi</strong>, có nhiệm vụ trao đổi khí (lấy khí ô-xy và thải khí các-bô-níc).</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🌬️ Khi <strong>hít vào</strong>: không khí đi qua mũi → khí quản → phế quản → vào hai lá phổi (lồng ngực phồng lên)</div>\n    <div>💨 Khi <strong>thở ra</strong>: không khí từ phổi đi ra ngoài (lồng ngực xẹp xuống)</div>\n  </div>\n  <ul>\n    <li>Trong mũi có lông mũi và lớp dịch nhầy giúp cản bụi, làm ấm không khí nên <strong>cần hít thở bằng mũi</strong> (không nên thở bằng miệng)</li>\n    <li>Không khí trong lành, nhiều cây xanh rất tốt cho phổi; khói bụi và khói thuốc lá rất có hại cho phổi</li>\n    <li>Giữ ấm cổ và ngực khi trời lạnh, đeo khẩu trang nơi nhiều bụi</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Hít thở bằng mũi ở nơi không khí trong lành và giữ ấm cổ ngực khi trời lạnh để bảo vệ hai lá phổi!\n  </div>\n</div>\n",
            "visualAid": "👃 Mũi ➜ Khí quản ➜ Phế quản ➜ 🫁 Hai lá phổi (Trao đổi khí)",
            "questions": [
              {
                "id": "khoa-hoc-2-10-co-quan-ho-hap-q1",
                "type": "multiple-choice",
                "prompt": "Cơ quan hô hấp của con người gồm những bộ phận chính nào?",
                "visual": "👃 ➜ 🫁",
                "options": [
                  "Mũi, khí quản, phế quản và hai lá phổi",
                  "Dạ dày và ruột non",
                  "Thận và bóng đái",
                  "Xương tay và xương chân"
                ],
                "correctIndex": 0,
                "hint": "Đường dẫn không khí từ mũi đi xuống hai lá phổi ở lồng ngực.",
                "explanation": "Cơ quan hô hấp gồm mũi, khí quản, phế quản và hai lá phổi."
              },
              {
                "id": "khoa-hoc-2-10-co-quan-ho-hap-q2",
                "type": "multiple-choice",
                "prompt": "Nhiệm vụ chính của cơ quan hô hấp là gì?",
                "visual": "🌬️🫁",
                "options": [
                  "Nghiền nát thức ăn",
                  "Thực hiện trao đổi khí giữa cơ thể với môi trường (hít khí ô-xy và thở ra khí các-bô-níc)",
                  "Lọc máu tạo thành nước tiểu",
                  "Cầm nắm đồ vật"
                ],
                "correctIndex": 1,
                "hint": "Hoạt động hít vào và thở ra suốt ngày đêm.",
                "explanation": "Cơ quan hô hấp giúp cơ thể trao đổi khí với môi trường bên ngoài."
              },
              {
                "id": "khoa-hoc-2-10-co-quan-ho-hap-q3",
                "type": "multiple-choice",
                "prompt": "Vì sao chúng ta nên hít thở bằng MŨI mà không nên hít thở bằng miệng?",
                "visual": "👃✅  👄🚫",
                "options": [
                  "Vì trong mũi có lông mũi và lớp niêm mạc giúp cản bụi, làm ấm và làm ẩm không khí trước khi vào phổi",
                  "Vì miệng chỉ dùng để hát",
                  "Vì thở bằng mũi không cần không khí",
                  "Vì mũi nằm ở gần mắt"
                ],
                "correctIndex": 0,
                "hint": "Lông mũi giống như tấm lưới lọc bụi tự nhiên.",
                "explanation": "Mũi có lông mũi và dịch nhầy giúp lọc bụi, làm ấm và làm ẩm không khí, bảo vệ phổi."
              },
              {
                "id": "khoa-hoc-2-10-co-quan-ho-hap-q4",
                "type": "multiple-choice",
                "prompt": "Bầu không khí ở nơi nào dưới đây TRONG LÀNH, tốt cho cơ quan hô hấp nhất?",
                "visual": "🌳🏞️🌬️",
                "options": [
                  "Công viên có nhiều cây xanh, sạch sẽ, thoáng mát",
                  "Nơi đang đốt rác có nhiều khói đen khét lẹt",
                  "Phòng kín có người đang hút thuốc lá",
                  "Đường phố đang kẹt xe đầy khói bụi"
                ],
                "correctIndex": 0,
                "hint": "Cây xanh tỏa ra khí ô-xy trong lành.",
                "explanation": "Nơi có nhiều cây xanh, sạch sẽ có bầu không khí trong lành rất tốt cho phổi."
              },
              {
                "id": "khoa-hoc-2-10-co-quan-ho-hap-q5",
                "type": "multiple-choice",
                "prompt": "Vào mùa đông trời giá rét hoặc khi đi ra đường nhiều khói bụi, em cần làm gì để bảo vệ cơ quan hô hấp?",
                "visual": "🧣😷❄️",
                "options": [
                  "Mặc áo thật mỏng và uống nhiều nước đá lạnh",
                  "Đeo khẩu trang khi ra đường, mặc ấm và quàng khăn giữ ấm cổ, ngực",
                  "Đứng hít khói bụi ngoài đường",
                  "Ngồi trước quạt gió lạnh thổi thẳng vào mặt"
                ],
                "correctIndex": 1,
                "hint": "Khẩu trang ngăn bụi và khăn ấm ngăn gió lạnh làm viêm họng, viêm phổi.",
                "explanation": "Cần đeo khẩu trang chắn bụi và giữ ấm cổ, ngực khi trời lạnh để phòng bệnh hô hấp."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-11-co-quan-bai-tiet-nuoc-tieu",
            "lessonNo": 46,
            "title": "Cơ quan bài tiết nước tiểu & giữ vệ sinh",
            "icon": "💧",
            "description": "Tìm hiểu hai quả thận, ống dẫn nước tiểu, bóng đái và thói quen uống đủ nước!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>💧 11. Cơ quan bài tiết nước tiểu</h3>\n  <p><strong>Cơ quan bài tiết nước tiểu</strong> giúp lọc máu, đưa các chất thải độc hại hòa tan trong nước ra ngoài cơ thể dưới dạng nước tiểu.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🫘 <strong>Các bộ phận</strong>: Hai quả thận → Hai ống dẫn nước tiểu → Bóng đái (bàng quang) → Ống đái</div>\n    <div>🥤 <strong>Cách bảo vệ</strong>: Uống đủ nước sạch mỗi ngày và <strong>không nhịn đi tiểu</strong></div>\n  </div>\n  <ul>\n    <li><strong>Hai quả thận</strong> làm nhiệm vụ lọc máu để tạo thành nước tiểu</li>\n    <li><strong>Bóng đái</strong> là nơi chứa nước tiểu trước khi thải ra ngoài qua ống đái</li>\n    <li>Giữ vệ sinh cơ thể sạch sẽ, thay quần áo lót hằng ngày và không ăn quá mặn</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Uống đủ nước sạch mỗi ngày và đi tiểu ngay khi buồn tiểu để hai quả thận luôn khỏe mạnh!\n  </div>\n</div>\n",
            "visualAid": "🫘 Hai quả thận (lọc máu) ➜ Ống dẫn nước tiểu ➜ Bóng đái ➜ Ống đái",
            "questions": [
              {
                "id": "khoa-hoc-2-11-co-quan-bai-tiet-nuoc-tieu-q1",
                "type": "multiple-choice",
                "prompt": "Cơ quan bài tiết nước tiểu gồm những bộ phận nào?",
                "visual": "🫘 ➜ 💧",
                "options": [
                  "Hai quả thận, ống dẫn nước tiểu, bóng đái và ống đái",
                  "Mũi, khí quản và hai lá phổi",
                  "Tim và các mạch máu",
                  "Hộp sọ và cột sống"
                ],
                "correctIndex": 0,
                "hint": "Bắt đầu từ hai quả thận lọc máu rồi dẫn xuống bóng đái.",
                "explanation": "Cơ quan bài tiết nước tiểu gồm: hai quả thận, ống dẫn nước tiểu, bóng đái và ống đái."
              },
              {
                "id": "khoa-hoc-2-11-co-quan-bai-tiet-nuoc-tieu-q2",
                "type": "multiple-choice",
                "prompt": "Bộ phận nào có nhiệm vụ LỌC MÁU để lấy các chất thải độc hại tạo thành nước tiểu?",
                "visual": "🫘 Lọc máu",
                "options": [
                  "Dạ dày",
                  "Hai quả thận",
                  "Lá phổi",
                  "Bàn tay"
                ],
                "correctIndex": 1,
                "hint": "Hai bộ phận hình giống hạt đậu nằm ở vùng thắt lưng.",
                "explanation": "Hai quả thận có chức năng lọc máu tạo thành nước tiểu."
              },
              {
                "id": "khoa-hoc-2-11-co-quan-bai-tiet-nuoc-tieu-q3",
                "type": "multiple-choice",
                "prompt": "Trước khi được thải ra ngoài qua ống đái, nước tiểu được chứa tạm thời ở bộ phận nào?",
                "visual": "💧 Nơi chứa nước tiểu",
                "options": [
                  "Bóng đái (bàng quang)",
                  "Khí quản",
                  "Thực quản",
                  "Lỗ mũi"
                ],
                "correctIndex": 0,
                "hint": "Bộ phận giống như chiếc túi chứa nước tiểu.",
                "explanation": "Bóng đái (bàng quang) là nơi chứa nước tiểu trước khi thải ra ngoài."
              },
              {
                "id": "khoa-hoc-2-11-co-quan-bai-tiet-nuoc-tieu-q4",
                "type": "multiple-choice",
                "prompt": "Thói quen nào dưới đây giúp bảo vệ cơ quan bài tiết nước tiểu khỏe mạnh?",
                "visual": "🥤💧✅",
                "options": [
                  "Nhịn uống nước cả ngày và nhịn đi tiểu thật lâu",
                  "Uống đủ nước đun sôi để nguội mỗi ngày, không nhịn tiểu và giữ vệ sinh sạch sẽ",
                  "Chỉ uống nước ngọt có ga thay cho nước lọc và ăn thật mặn",
                  "Mặc quần áo ẩm ướt bẩn"
                ],
                "correctIndex": 1,
                "hint": "Cơ thể cần nước sạch để thận lọc chất thải dễ dàng.",
                "explanation": "Uống đủ nước sạch, đi tiểu kịp thời (không nhịn tiểu) và giữ vệ sinh giúp bảo vệ thận và bóng đái."
              },
              {
                "id": "khoa-hoc-2-11-co-quan-bai-tiet-nuoc-tieu-q5",
                "type": "multiple-choice",
                "prompt": "Vì sao chúng ta KHÔNG NÊN nhịn đi tiểu khi đã buồn tiểu?",
                "visual": "🚽⏰",
                "options": [
                  "Vì nhịn tiểu lâu sẽ làm căng tức bóng đái, dễ gây viêm nhiễm và sỏi thận có hại cho sức khỏe",
                  "Vì nhịn tiểu làm tóc dài nhanh",
                  "Vì nhịn tiểu làm quên bài học",
                  "Vì nhịn tiểu làm trời mưa"
                ],
                "correctIndex": 0,
                "hint": "Nước tiểu chứa chất thải cần được đưa ra ngoài đúng lúc.",
                "explanation": "Nhịn đi tiểu làm chất thải ứ đọng lâu trong bóng đái, dễ gây viêm đường tiết niệu và hại thận."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-12-cac-mua-trong-nam",
            "lessonNo": 47,
            "title": "Các mùa trong năm ở Việt Nam",
            "icon": "🌦️",
            "description": "Tìm hiểu đặc điểm thời tiết các mùa ở miền Bắc và miền Nam nước ta!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🌦️ 12. Các mùa trong năm và cách giữ sức khỏe</h3>\n  <p>Ở nước ta, <strong>miền Bắc</strong> thường có 4 mùa rõ rệt (Xuân, Hạ, Thu, Đông), còn <strong>miền Nam</strong> có 2 mùa chính là <strong>mùa mưa</strong> và <strong>mùa khô</strong>.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🌸☀️🍂❄️ <strong>Miền Bắc (4 mùa)</strong>: Xuân ấm áp có mưa phùn; Hạ nắng nóng có mưa rào; Thu mát mẻ; Đông lạnh giá</div>\n    <div>☀️🌧️ <strong>Miền Nam (2 mùa)</strong>: Mùa khô nắng nhiều và mùa mưa có nhiều cơn mưa lớn</div>\n  </div>\n  <ul>\n    <li>Mùa hạ trời nắng nóng: mặc quần áo thoáng mát, đội mũ nón khi ra nắng, uống nhiều nước</li>\n    <li>Mùa đông trời lạnh: mặc áo ấm, quàng khăn, đi tất để không bị cảm lạnh</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Mặc trang phục phù hợp với thời tiết từng mùa để cơ thể luôn khỏe mạnh!\n  </div>\n</div>\n",
            "visualAid": "Miền Bắc: 🌸 Xuân - ☀️ Hạ - 🍂 Thu - ❄️ Đông | Miền Nam: ☀️ Mùa khô - 🌧️ Mùa mưa",
            "questions": [
              {
                "id": "khoa-hoc-2-12-cac-mua-trong-nam-q1",
                "type": "multiple-choice",
                "prompt": "Ở miền Bắc nước ta, một năm thường chia thành mấy mùa rõ rệt?",
                "visual": "🌸 ☀️ 🍂 ❄️",
                "options": [
                  "2 mùa",
                  "3 mùa",
                  "4 mùa: Xuân, Hạ, Thu, Đông",
                  "6 mùa"
                ],
                "correctIndex": 2,
                "hint": "Đếm: Xuân, Hạ, Thu, Đông.",
                "explanation": "Miền Bắc nước ta có 4 mùa rõ rệt: Xuân, Hạ, Thu, Đông."
              },
              {
                "id": "khoa-hoc-2-12-cac-mua-trong-nam-q2",
                "type": "multiple-choice",
                "prompt": "Ở miền Nam nước ta, thời tiết trong năm chủ yếu chia thành hai mùa nào?",
                "visual": "☀️ & 🌧️",
                "options": [
                  "Mùa tuyết rơi và mùa băng giá",
                  "Mùa mưa và mùa khô",
                  "Mùa thu và mùa đông lạnh",
                  "Chỉ có mùa đông quanh năm"
                ],
                "correctIndex": 1,
                "hint": "Miền Nam ấm áp quanh năm, chia theo lượng mưa.",
                "explanation": "Ở miền Nam, một năm chia thành hai mùa chính là mùa mưa và mùa khô."
              },
              {
                "id": "khoa-hoc-2-12-cac-mua-trong-nam-q3",
                "type": "multiple-choice",
                "prompt": "Vào mùa hạ (mùa hè) khi đi ra ngoài trời nắng gắt, em nên làm gì để không bị say nắng?",
                "visual": "☀️🧢🥤",
                "options": [
                  "Mặc áo bông thật dày và chạy dưới nắng trưa",
                  "Đội mũ, nón rộng vành, mặc quần áo thoáng mát và uống đủ nước",
                  "Để đầu trần đứng dưới nắng gay gắt buổi trưa",
                  "Không uống một giọt nước nào"
                ],
                "correctIndex": 1,
                "hint": "Che nắng cho đầu và bổ sung nước cho cơ thể.",
                "explanation": "Khi đi dưới trời nắng mùa hè cần đội mũ nón, mặc thoáng mát và uống đủ nước để tránh say nắng."
              },
              {
                "id": "khoa-hoc-2-12-cac-mua-trong-nam-q4",
                "type": "multiple-choice",
                "prompt": "Vào mùa đông khi thời tiết lạnh giá, em cần mặc trang phục như thế nào?",
                "visual": "❄️🧥🧣🧦",
                "options": [
                  "Mặc áo ấm, đội mũ len, quàng khăn và đi tất ấm",
                  "Chỉ mặc áo cộc tay mỏng manh",
                  "Tắm bằng nước đá lạnh",
                  "Đi chân đất trên nền gạch lạnh"
                ],
                "correctIndex": 0,
                "hint": "Giữ ấm cơ thể, đặc biệt là cổ, ngực và bàn chân.",
                "explanation": "Mùa đông cần mặc quần áo ấm, quàng khăn, đi tất để giữ ấm cơ thể, phòng cảm lạnh."
              },
              {
                "id": "khoa-hoc-2-12-cac-mua-trong-nam-q5",
                "type": "multiple-choice",
                "prompt": "Đặc điểm thời tiết thường gặp của mùa hạ (mùa hè) là gì?",
                "visual": "☀️🌡️⛈️",
                "options": [
                  "Trời nắng nóng, nhiệt độ cao và thường có những cơn mưa rào kèm dông",
                  "Trời rét đậm, có sương muối",
                  "Gió heo may se lạnh, lá vàng rơi",
                  "Mưa phùn ẩm ướt suốt ngày"
                ],
                "correctIndex": 0,
                "hint": "Mùa hè trời rất nóng và hay có mưa rào bất chợt.",
                "explanation": "Mùa hạ có thời tiết nắng nóng, oi bức và thường có mưa rào."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-13-mat-troi-trai-dat-mat-trang",
            "lessonNo": 48,
            "title": "Mặt Trời - Trái Đất - Mặt Trăng & Ngày đêm",
            "icon": "🌞",
            "description": "Khám phá Mặt Trời chiếu sáng, Trái Đất của chúng ta và hiện tượng ngày - đêm!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🌞 13. Mặt Trời, Trái Đất, Mặt Trăng và Ngày - Đêm</h3>\n  <p>Chúng ta đang sống trên <strong>Trái Đất</strong>. <strong>Mặt Trời</strong> là quả cầu lửa khổng lồ tỏa ánh sáng và hơi ấm cho Trái Đất.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>🌞 <strong>Ban ngày</strong>: Phần Trái Đất hướng về phía Mặt Trời được chiếu sáng → là ban ngày</div>\n    <div>🌙 <strong>Ban đêm</strong>: Phần Trái Đất khuất ánh nắng Mặt Trời thì tối → là ban đêm, ta nhìn thấy Mặt Trăng và các vì sao</div>\n  </div>\n  <ul>\n    <li>Mặt Trời mọc ở <strong>hướng Đông</strong> vào buổi sáng và lặn ở <strong>hướng Tây</strong> vào buổi chiều</li>\n    <li>Ánh sáng và nhiệt của Mặt Trời giúp cây cối xanh tươi, con người và động vật khỏe mạnh</li>\n    <li>Mặt Trăng chuyển động quanh Trái Đất; vào đêm rằm (15 âm lịch) Mặt Trăng tròn và sáng nhất</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Mặt Trời mọc hướng Đông, lặn hướng Tây; có Mặt Trời chiếu sáng là ban ngày!\n  </div>\n</div>\n",
            "visualAid": "🌅 Sáng mọc hướng Đông ➜ 🌞 Ban ngày ➜ 🌇 Chiều lặn hướng Tây ➜ 🌙⭐ Ban đêm",
            "questions": [
              {
                "id": "khoa-hoc-2-13-mat-troi-trai-dat-mat-trang-q1",
                "type": "multiple-choice",
                "prompt": "Hằng ngày, chúng ta quan sát thấy Mặt Trời mọc ở hướng nào vào buổi sáng và lặn ở hướng nào vào buổi chiều?",
                "visual": "🌅 Đông ➜ 🌇 Tây",
                "options": [
                  "Mọc ở hướng Đông, lặn ở hướng Tây",
                  "Mọc ở hướng Tây, lặn ở hướng Đông",
                  "Mọc ở hướng Bắc, lặn ở hướng Nam",
                  "Đứng yên một chỗ cả ngày lẫn đêm"
                ],
                "correctIndex": 0,
                "hint": "Buổi sáng nhìn về phía biển Đông thấy Mặt Trời mọc.",
                "explanation": "Mặt Trời mọc ở hướng Đông vào buổi sáng và lặn ở hướng Tây vào buổi chiều."
              },
              {
                "id": "khoa-hoc-2-13-mat-troi-trai-dat-mat-trang-q2",
                "type": "multiple-choice",
                "prompt": "Mặt Trời mang lại điều gì vô cùng quan trọng cho sự sống trên Trái Đất?",
                "visual": "🌞 ➜ 🌍🌱",
                "options": [
                  "Tỏa ra băng tuyết lạnh giá",
                  "Cung cấp ánh sáng và hơi ấm (nhiệt) giúp con người, động vật và cây cối sinh sống",
                  "Chỉ chiếu sáng vào ban đêm",
                  "Làm cho Trái Đất tối đen"
                ],
                "correctIndex": 1,
                "hint": "Nếu không có ánh nắng Mặt Trời, Trái Đất sẽ tối tăm và lạnh giá.",
                "explanation": "Mặt Trời chiếu ánh sáng và tỏa hơi ấm nuôi dưỡng muôn loài trên Trái Đất."
              },
              {
                "id": "khoa-hoc-2-13-mat-troi-trai-dat-mat-trang-q3",
                "type": "multiple-choice",
                "prompt": "Vào ban đêm khi bầu trời quang mây, nhìn lên bầu trời ta thường thấy gì?",
                "visual": "🌌🌙⭐",
                "options": [
                  "Mặt Trăng và những ngôi sao lấp lánh",
                  "Cầu vồng bảy sắc và Mặt Trời chói chang",
                  "Chỉ thấy ánh nắng vàng rực",
                  "Không có bất cứ thứ gì trên bầu trời"
                ],
                "correctIndex": 0,
                "hint": "Vật thể tỏa ánh sáng dịu dàng trên bầu trời đêm cùng các vì sao.",
                "explanation": "Ban đêm trời quang mây, ta nhìn thấy Mặt Trăng và các ngôi sao."
              },
              {
                "id": "khoa-hoc-2-13-mat-troi-trai-dat-mat-trang-q4",
                "type": "multiple-choice",
                "prompt": "Vào đêm Rằm (ngày 15 âm lịch hằng tháng, như đêm Rằm Trung thu), Mặt Trăng có hình dạng như thế nào?",
                "visual": "🌕 Đêm rằm 15 âm lịch",
                "options": [
                  "Tròn vành vạnh và rất sáng",
                  "Biến mất hoàn toàn không nhìn thấy",
                  "Có hình vuông bốn cạnh",
                  "Có hình tam giác"
                ],
                "correctIndex": 0,
                "hint": "Đêm rằm trăng sáng tròn xoe như chiếc đĩa bạc.",
                "explanation": "Vào đêm rằm (15 âm lịch), Mặt Trăng tròn vành vạnh."
              },
              {
                "id": "khoa-hoc-2-13-mat-troi-trai-dat-mat-trang-q5",
                "type": "multiple-choice",
                "prompt": "Vì sao chúng ta KHÔNG được nhìn thẳng trực tiếp vào Mặt Trời đang chiếu sáng chói chang?",
                "visual": "🌞👀🚫",
                "options": [
                  "Vì ánh sáng Mặt Trời rất mạnh có thể làm chói mắt và gây hại nghiêm trọng cho đôi mắt",
                  "Vì Mặt Trời sẽ chạy trốn mất",
                  "Vì sẽ làm trời tối ngay lập tức",
                  "Vì làm hỏng đôi giày đang đi"
                ],
                "correctIndex": 0,
                "hint": "Ánh nắng Mặt Trời có cường độ sáng rất mạnh.",
                "explanation": "Ánh sáng Mặt Trời rất chói và mạnh, nhìn trực tiếp sẽ gây tổn thương võng mạc mắt."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-14-phong-tranh-thien-tai",
            "lessonNo": 49,
            "title": "Phòng tránh thiên tai: Bão, lũ, ngập lụt",
            "icon": "⛈️",
            "description": "Nhận biết dấu hiệu bão lũ và kỹ năng giữ an toàn khi có mưa bão, ngập lụt!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>⛈️ 14. Kỹ năng an toàn khi có mưa bão, lũ lụt</h3>\n  <p><strong>Bão, lũ, ngập lụt, sấm sét</strong> là các hiện tượng thiên tai nguy hiểm. Biết cách phòng tránh sẽ giúp bảo vệ tính mạng và tài sản.</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>⛈️ <strong>Khi có dông bão, sấm sét</strong>: ở trong nhà kiên cố, đóng chặt cửa; <strong>không trú mưa dưới gốc cây to</strong> ở ngoài đồng</div>\n    <div>🌊 <strong>Khi có lũ, ngập lụt</strong>: tuyệt đối <strong>không tự ý lội qua suối lũ, ngầm tràn hay đường ngập sâu</strong></div>\n  </div>\n  <ul>\n    <li>Trước khi bão đến: xem dự báo thời tiết, chằng chống nhà cửa, cắt tỉa cành cây, chuẩn bị đèn pin và đồ ăn nước uống</li>\n    <li>Khi có sấm sét: tắt ti vi, rút phích cắm thiết bị điện không cần thiết, không đứng ở nơi trống trải</li>\n    <li>Sau bão lũ: tránh xa dây điện bị đứt rơi xuống đường, dọn vệ sinh môi trường</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Khi mưa dông có sấm sét: ở trong nhà, không trú dưới cây to; khi có lũ: không lội qua dòng nước chảy xiết!\n  </div>\n</div>\n",
            "visualAid": "⛈️ Có bão sét: Ở trong nhà, tránh gốc cây to | 🌊 Có lũ: Không lội qua nước sâu chảy xiết",
            "questions": [
              {
                "id": "khoa-hoc-2-14-phong-tranh-thien-tai-q1",
                "type": "multiple-choice",
                "prompt": "Khi đang ở ngoài đường mà gặp cơn mưa dông lớn kèm theo SẤM SÉT, em cần tránh làm điều gì?",
                "visual": "⛈️⚡🌳🚫",
                "options": [
                  "Tìm ngôi nhà kiên cố gần nhất để trú mưa",
                  "Đứng trú mưa ngay dưới gốc cây cổ thụ cao to ở nơi trống trải",
                  "Đi vào trong nhà và đóng cửa sổ lại",
                  "Nghe theo hướng dẫn an toàn của người lớn"
                ],
                "correctIndex": 1,
                "hint": "Sét rất dễ đánh vào những cây cao đứng lẻ loi ngoài trời.",
                "explanation": "Tuyệt đối không trú mưa dưới gốc cây to khi có sấm sét vì rất dễ bị sét đánh."
              },
              {
                "id": "khoa-hoc-2-14-phong-tranh-thien-tai-q2",
                "type": "multiple-choice",
                "prompt": "Khi có bão lớn đang đổ bộ với gió giật mạnh và mưa to, em nên làm gì?",
                "visual": "🌀🏠",
                "options": [
                  "Ra ngoài sân thả diều và tắm mưa",
                  "Ở yên trong ngôi nhà kiên cố, đóng chặt cửa và tránh xa cửa kính",
                  "Ra bờ sông, bờ biển xem sóng to",
                  "Trèo lên mái nhà chơi"
                ],
                "correctIndex": 1,
                "hint": "Gió bão có thể làm gãy cành cây, tốc mái tôn rất nguy hiểm.",
                "explanation": "Khi có bão lớn, em phải ở trong nhà kiên cố, đóng chặt cửa và nghe theo người lớn."
              },
              {
                "id": "khoa-hoc-2-14-phong-tranh-thien-tai-q3",
                "type": "multiple-choice",
                "prompt": "Trên đường đi học về sau trận mưa lớn, nếu gặp đoạn đường hoặc con suối bị nước lũ ngập sâu và chảy xiết, em phải làm gì?",
                "visual": "🌊🚧🛑",
                "options": [
                  "Cố gắng tự lội qua dòng nước chảy xiết một mình",
                  "Rủ các bạn nhảy xuống bơi thi",
                  "Dừng lại ở nơi cao ráo an toàn, tuyệt đối không tự ý lội qua và nhờ người lớn giúp đỡ",
                  "Đi xe đạp lao thật nhanh xuống dòng nước lũ"
                ],
                "correctIndex": 2,
                "hint": "Nước lũ chảy xiết có thể cuốn trôi người rất nguy hiểm.",
                "explanation": "Tuyệt đối không tự ý lội qua nơi ngập sâu, nước chảy xiết; phải dừng lại ở nơi an toàn và nhờ người lớn."
              },
              {
                "id": "khoa-hoc-2-14-phong-tranh-thien-tai-q4",
                "type": "multiple-choice",
                "prompt": "Trước khi cơn bão đến, các gia đình nên làm gì để chủ động phòng tránh thiệt hại?",
                "visual": "📻🏠🔦",
                "options": [
                  "Theo dõi bản tin dự báo thời tiết, chằng chống nhà cửa, chuẩn bị đèn pin, nước sạch và lương thực",
                  "Mở tung tất cả các cửa sổ và cửa chính",
                  "Đem đồ đạc ra phơi ngoài sân",
                  "Đi du lịch bằng thuyền nhỏ ra biển"
                ],
                "correctIndex": 0,
                "hint": "Chuẩn bị sẵn sàng nhà cửa và nhu yếu phẩm trước khi bão vào.",
                "explanation": "Theo dõi dự báo thời tiết, chằng chống nhà cửa và chuẩn bị đồ thiết yếu giúp phòng bão an toàn."
              },
              {
                "id": "khoa-hoc-2-14-phong-tranh-thien-tai-q5",
                "type": "multiple-choice",
                "prompt": "Sau khi bão tan, nếu đi trên đường thấy có sợi dây điện bị đứt rơi xuống mặt đường ướt, em cần làm gì?",
                "visual": "⚠️⚡💧",
                "options": [
                  "Chạy lại cầm dây điện kéo sang bên lề đường",
                  "Đứng cách thật xa, nhắc mọi người không lại gần và báo ngay cho người lớn hoặc thợ điện",
                  "Lội vào vũng nước ngay chỗ dây điện rơi",
                  "Lấy que sắt chọc vào dây điện"
                ],
                "correctIndex": 1,
                "hint": "Dây điện đứt có thể vẫn còn điện và truyền điện qua nước gây giật chết người.",
                "explanation": "Phải đứng tránh thật xa dây điện đứt và báo ngay cho người lớn để gọi nhân viên điện lực xử lý."
              }
            ]
          },
          {
            "id": "khoa-hoc-2-15-on-tap-tnxh-2",
            "lessonNo": 50,
            "title": "Ôn tập Tự nhiên & Xã hội Lớp 2",
            "icon": "🏆",
            "description": "Tổng hợp kiến thức về gia đình, trường học, cộng đồng, cơ thể người và thiên nhiên!",
            "lessonHtml": "\n<div class=\"lesson-box\">\n  <h3>🏆 15. Ôn tập tổng hợp Tự nhiên & Xã hội Lớp 2</h3>\n  <p>Chúng mình cùng ôn lại những bài học bổ ích đã khám phá trong môn Tự nhiên & Xã hội Lớp 2 nhé!</p>\n  <div class=\"visual-card\" style=\"background:#FFF3CD;padding:12px;border-radius:12px;margin:10px 0;font-size:1.3rem;line-height:1.7;\">\n    <div>👨‍👩‍👧‍👦 <strong>Gia đình - Trường học - Cộng đồng</strong>: Yêu thương gia đình, giữ trường sạch đẹp, mua bán văn minh, đi đường đúng luật giao thông</div>\n    <div>🦴🫁🫘 <strong>Con người & Tự nhiên</strong>: Chăm sóc hệ cơ - xương, cơ quan hô hấp, cơ quan bài tiết; bảo vệ cây cối, con vật và phòng tránh thiên tai</div>\n  </div>\n  <ul>\n    <li>Ngồi học thẳng lưng, hít thở không khí trong lành, uống đủ nước mỗi ngày</li>\n    <li>Bảo vệ môi trường sống của thực vật và động vật trên cạn cũng như dưới nước</li>\n    <li>Luôn đặt an toàn của bản thân và mọi người lên hàng đầu</li>\n  </ul>\n  <div class=\"tip-box\" style=\"background:#E8F8F5;padding:10px 14px;border-left:4px solid #4ECDC4;border-radius:8px;\">\n    💡 <strong>Mẹo nhỏ:</strong> Em là học sinh Lớp 2 chăm ngoan: biết tự chăm sóc sức khỏe, yêu thiên nhiên và sống an toàn!\n  </div>\n</div>\n",
            "visualAid": "👨‍👩‍👧‍👦 Gia đình & Cộng đồng | 🦴🫁 Cơ thể khỏe mạnh | 🌍🌞 Thiên nhiên & Trái Đất",
            "questions": [
              {
                "id": "khoa-hoc-2-15-on-tap-tnxh-2-q1",
                "type": "multiple-choice",
                "prompt": "Ôn tập cơ thể người: Ghép nối nào dưới đây là ĐÚNG giữa cơ quan và chức năng của nó?",
                "visual": "🦴 🫁 🫘",
                "options": [
                  "Hệ cơ - xương giúp vận động; Phổi giúp trao đổi khí; Thận giúp lọc máu tạo nước tiểu",
                  "Phổi giúp lọc máu tạo nước tiểu; Thận giúp hít thở không khí",
                  "Bộ xương dùng để thở; Mũi dùng để lọc máu",
                  "Bóng đái dùng để hít khí ô-xy"
                ],
                "correctIndex": 0,
                "hint": "Xương cơ để vận động, phổi để thở, thận để lọc máu.",
                "explanation": "Hệ cơ - xương giúp vận động, cơ quan hô hấp (phổi) trao đổi khí, cơ quan bài tiết (thận) lọc máu tạo nước tiểu."
              },
              {
                "id": "khoa-hoc-2-15-on-tap-tnxh-2-q2",
                "type": "multiple-choice",
                "prompt": "Ôn tập thực vật & động vật: Cặp sinh vật nào dưới đây đều sống ở môi trường DƯỚI NƯỚC?",
                "visual": "🪷🐟💧",
                "options": [
                  "Cây thông và con hươu sao",
                  "Cây hoa sen và con cá chép",
                  "Cây xương rồng và con lạc đà",
                  "Cây bàng và con chim sẻ"
                ],
                "correctIndex": 1,
                "hint": "Tìm loài cây và con vật cùng sống trong ao, hồ.",
                "explanation": "Cây hoa sen và con cá chép đều sống ở môi trường dưới nước."
              },
              {
                "id": "khoa-hoc-2-15-on-tap-tnxh-2-q3",
                "type": "multiple-choice",
                "prompt": "Ôn tập an toàn giao thông: Khi đèn tín hiệu giao thông chuyển sang MÀU ĐỎ, người và phương tiện tham gia giao thông phải làm gì?",
                "visual": "🚦🔴",
                "options": [
                  "Phóng thật nhanh qua ngã tư",
                  "Dừng lại trước vạch dừng quy định",
                  "Vừa đi vừa bấm còi inh ỏi",
                  "Đi lùi lại phía sau"
                ],
                "correctIndex": 1,
                "hint": "Đèn đỏ báo hiệu dừng lại, đèn xanh mới được đi.",
                "explanation": "Khi gặp đèn đỏ, mọi người và phương tiện phải dừng lại trước vạch dừng."
              },
              {
                "id": "khoa-hoc-2-15-on-tap-tnxh-2-q4",
                "type": "multiple-choice",
                "prompt": "Ôn tập Trái Đất & Bầu trời: Hiện tượng ban ngày và ban đêm trên Trái Đất gắn liền với thiên thể nào chiếu sáng cho Trái Đất?",
                "visual": "🌞 ➜ 🌍",
                "options": [
                  "Mặt Trời chiếu sáng và sưởi ấm cho Trái Đất",
                  "Đèn điện trong nhà chiếu sáng cả Trái Đất",
                  "Đám mây tự phát sáng",
                  "Sao Hỏa chiếu sáng ban ngày"
                ],
                "correctIndex": 0,
                "hint": "Quả cầu lửa khổng lồ mọc ở hướng Đông mỗi buổi sáng.",
                "explanation": "Mặt Trời chiếu sáng cho Trái Đất tạo nên ban ngày ấm áp."
              },
              {
                "id": "khoa-hoc-2-15-on-tap-tnxh-2-q5",
                "type": "multiple-choice",
                "prompt": "Thói quen hằng ngày nào giúp em luôn khỏe mạnh, an toàn và được mọi người yêu quý?",
                "visual": "🌟👧👦🌟",
                "options": [
                  "Lễ phép với người lớn, ngồi học thẳng lưng, ăn uống vệ sinh, tập thể dục và bảo vệ môi trường",
                  "Thức khuya, xả rác bừa bãi và không vâng lời ông bà cha mẹ",
                  "Chơi các trò nguy hiểm như trèo cây, nghịch điện",
                  "Nhịn uống nước và không chịu đánh răng rửa tay"
                ],
                "correctIndex": 0,
                "hint": "Tổng hợp những thói quen tốt của học sinh Lớp 2 chăm ngoan.",
                "explanation": "Lễ phép, giữ tư thế ngồi đúng, rèn luyện sức khỏe và bảo vệ môi trường là thói quen của học sinh ngoan."
              }
            ]
          }
        ]
      }
    ]
  }
};
