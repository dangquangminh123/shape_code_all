# Code All Shape

Thư viện mẫu shape tương tác dùng Next.js 15 App Router, React 19 và TypeScript.

## Chạy local

```sh
npm install
npm run dev
```

- Mở http://localhost:3210 để vào Phần 1. Đường dẫn `/` luôn chuyển đến `/phan-1`.
- [Phần 1](http://localhost:3210/phan-1) giữ 46 mẫu từ Step Stack đến Năm bước sống xanh.
- [Phần 2](http://localhost:3210/phan-2) gồm bốn mốc thời gian treo bằng kẹp giấy, bốn bước bắn cung, năm cuộn giấy, mũi tên quấn bốn dải giấy, bút chì bốn màu, SWOT cá nhân, vali bốn ngăn, bốn tờ giấy treo, cỏ bốn lá SWOT và vali sáu ngăn.

Hai trang trong `src/app/(gallery)/` dùng chung thanh chuyển phần. Mỗi trang chỉ nhập các mẫu của phần đó. Khi thêm mẫu mới vào Phần 2, sửa `src/app/(gallery)/phan-2/page.tsx`. Các trang xem riêng trong `src/app/shapes/` vẫn độc lập.

Phần 1 được dựng tĩnh khi build. Khi thay tệp mask, cần build lại để cập nhật trang này. Truy cập trực tiếp vẫn có đủ 46 mẫu trong HTML. Khi chuyển giữa hai phần, Next.js tải trước dữ liệu của phần còn lại. Lúc quay về Phần 1, `ShapeList.tsx` dùng chiều cao đã đo để giữ chỗ và dựng từng mẫu khi còn cách màn hình 900px. Mẫu đã dựng vẫn giữ trạng thái khi cuộn trong cùng trang.

## Hiệu ứng khi cuộn

Cả hai phần dùng chung `public/shape-auto-animations.js`. Khi mở trang, các mẫu đang trong tầm nhìn hiển thị đầy đủ và chờ lượt cuộn đầu tiên. Các mẫu tiếp theo chạy khi người xem cuộn tới.

- Mỗi mẫu chạy một lượt rồi giữ hình hoàn chỉnh. Nếu cuộn hẳn ra ngoài khi hiệu ứng đang chạy, lượt đó kết thúc ngay.
- Mỗi mẫu chờ riêng **60 giây kể từ khi kết thúc**. Cuộn lại sớm vẫn thấy hình tĩnh. Hết 60 giây, người xem phải cuộn trở lại mẫu để phát lượt mới. Đứng yên không kích hoạt hiệu ứng.
- Trên màn hình cao, mẫu có thể luôn hiện một phần. Cuộn qua rồi đưa mẫu trở lại vùng giữa màn hình cũng được tính là một lượt ghé lại. Với trang ngắn không có thanh cuộn, thao tác lăn chuột hoặc vuốt sẽ kích hoạt mẫu đủ thời gian chờ.
- Mốc thời gian được lưu trong `sessionStorage` của tab để chuyển phần hoặc tải lại trang vẫn giữ thời gian chờ. Khi trình duyệt chặn lưu trữ, mốc này chỉ được giữ trong bộ nhớ của trang.
- Bật chế độ giảm chuyển động để xem ngay bản tĩnh. Các thao tác chọn nội dung, bật đèn và nhấn vòi xịt vẫn hoạt động riêng.

## HC4 — Bốn mốc thời gian treo

[Xem riêng HC4](http://localhost:3210/shapes/hc4-hanging-circles). Sửa chữ, màu và tọa độ trong `src/components/shapes/hc4-hanging-circles/HangingCircles.tsx`. Khung SVG 640 × 360 giữ nguyên vị trí so le trên điện thoại. Bản màn hình nhỏ dùng câu ngắn và giữ nội dung đầy đủ trong nhãn truy cập.

Khi cuộn tới mẫu, dây và kẹp hạ xuống trước. Bốn thẻ hiện ra cùng lúc rồi sáng lần lượt từ 2014 đến 2017. Chạm, nhấp hoặc nhấn Enter/Space để bật hoặc tắt ánh sáng trên một thẻ. Escape tắt thẻ đang sáng. Chế độ giảm chuyển động hiển thị ngay cả bốn thẻ.

## BT4 — Bốn bước bắn cung

[Xem riêng BT4](http://localhost:3210/shapes/bt4-bullseye) hoặc [mở ngay trong Phần 2](http://localhost:3210/phan-2#bt4-bullseye). Sửa chữ và màu trong `src/components/shapes/bt4-bullseye/Bullseye.tsx`. Trên màn hình nhỏ, mỗi bước dùng một dòng mô tả ngắn. Nhãn truy cập giữ đủ nội dung.

Khi cuộn tới ít nhất một nửa mẫu, bia xuất hiện, mũi tên bay vào tâm rồi các ô mở theo thứ tự 01–04. Chế độ giảm chuyển động hiển thị ngay hình hoàn chỉnh.

Các SVG trong `public/assets/shapes/bt4-bullseye/` được cắt gọn theo đường viền gốc. Bia dùng đường bao của shape 1 với các vòng elip đồng tâm. Mũi tên dùng đường cắt của shape cung. Bốn mặt nạ ghép đầu nhọn của shape 5, 2, 4, 3 với thân bo tròn cùng kích thước.

## PR5 — Năm cuộn giấy

[Xem riêng PR5](http://localhost:3210/shapes/pr5-paper-rolls) hoặc [xem dưới mẫu bia trong Phần 2](http://localhost:3210/phan-2#pr5-paper-rolls). Chỉnh màu, nhãn, nội dung dài, nội dung ngắn và React Icons trong `src/components/shapes/pr5-paper-rolls/PaperRolls.tsx`.

Hai đường vẽ của SVG gốc nằm trong `public/assets/shapes/pr5-paper-rolls/`, cùng hệ tọa độ. Phần cuộn bên trái đứng yên khi mặt giấy, chữ, biểu tượng và nếp gấp trượt ra sau mép cuộn. Mỗi hàng mở xong trước khi hàng tiếp theo xuất hiện. Chế độ giảm chuyển động hiển thị ngay năm hàng.

## DA4 — Mũi tên quấn bốn dải giấy

[Xem riêng DA4](http://localhost:3210/shapes/da4-dart-ribbons) hoặc [xem trong Phần 2](http://localhost:3210/phan-2#da4-dart-ribbons). Khi cuộn tới, bia xuất hiện bên phải. Mũi tên bay ngang từ trái vào tâm rồi từng dải giấy mở ra theo thứ tự 1–4.

Ba SVG nằm trong `public/assets/shapes/da4-dart-ribbons/`. Mỗi dải có một mặt nạ động dùng chung cho hai mặt giấy. Mép giấy đi từ nếp gấp sát thân tên, vòng qua số phía trước, luồn xuống dưới rồi đi lên phía sau để lộ chữ và biểu tượng. Dải kế tiếp chỉ bắt đầu sau khi dải trước quấn xong. Hình dùng hệ tọa độ 1797 × 980 với tâm bia và đầu tên ở (1548, 524).

Sửa nội dung, nhãn ngắn cho màn hình nhỏ, màu và React Icons trong `src/components/shapes/da4-dart-ribbons/DartRibbons.tsx`. Bản di động giữ nguyên bố cục ngang và cung cấp lời mô tả đầy đủ cho trình đọc màn hình.

## PC4 — Bút chì bốn màu

[Xem riêng PC4](http://localhost:3210/shapes/pc4-pencil-steps) hoặc [xem trong Phần 2](http://localhost:3210/phan-2#pc4-pencil-steps). Khi cuộn xuống tới ngòi bút, hiệu ứng lắp ráp bắt đầu. Từng đoạn thân bút trượt theo trục nghiêng, lần lượt từ xanh dương đến đỏ, vàng và xanh lá. Sau khi mỗi đoạn vào vị trí, mũi tên cùng màu mang nội dung trượt vào từ bên cạnh.

Ba SVG gốc được tách thành bốn mặt nạ trong `public/assets/shapes/pc4-pencil-steps/` cho ngòi, thân bút và hai hướng mũi tên. Các đường nối giữa bốn đoạn dùng chung hệ tọa độ 750 × 500. Sửa chữ, câu ngắn cho điện thoại, React Icons và màu trong `src/components/shapes/pc4-pencil-steps/PencilSteps.tsx`.

## SW4 — Bốn câu hỏi SWOT cá nhân

[Xem riêng SW4](http://localhost:3210/shapes/sw4-personal-swot) hoặc [xem trong Phần 2](http://localhost:3210/phan-2#sw4-personal-swot). Khi cuộn tới, bốn mảnh bay chéo qua khung, lượn và lật mặt như lá trong gió rồi ghép lại sau 3,55 giây. Chữ S, W, O, T hiện trên các mảnh, tiếp theo là nhãn, đường nối và câu hỏi. Toàn bộ hiệu ứng kéo dài 4,35 giây.

Bốn mặt nạ SVG trong `public/assets/shapes/sw4-personal-swot/` dùng chung khung bố cục 1024 × 1024. Sửa câu hỏi, nhãn và màu trong `src/components/shapes/sw4-personal-swot/PersonalSwot.tsx`. Chỉnh đường bay và thời gian trong `personal-swot.css` cùng thư mục.

## SC4 — Vali bốn ngăn

[Xem riêng SC4](http://localhost:3210/shapes/sc4-suitcase) hoặc [xem trong Phần 2](http://localhost:3210/phan-2#sc4-suitcase). Khi cuộn tới, cả chiếc vali rơi từ trên xuống, chạm đáy rồi lắc nhẹ qua hai bên với biên độ giảm dần. Hiệu ứng dừng sau 1,8 giây.

Khung SVG 1089 × 980 giữ nguyên thứ tự 02, 03 phía trên và 01, 04 phía dưới. Ba mặt nạ quai, nắp và khóa nằm trong `public/assets/shapes/sc4-suitcase/`. Hai nửa nắp dùng chung một mặt nạ đối xứng. Chỉnh thân dưới, nội dung, màu và React Icons trong `src/components/shapes/sc4-suitcase/Suitcase.tsx`. Chỉnh hiệu ứng trong `suitcase.css` cùng thư mục.

## HP4 — Bốn tờ giấy treo

[Xem riêng HP4](http://localhost:3210/shapes/hp4-hanging-papers) hoặc [xem trong Phần 2](http://localhost:3210/phan-2#hp4-hanging-papers). Cuộn đến khe treo đầu tiên để bắt đầu. Từng tờ giấy đung đưa quanh cạnh trên và hiện dần. Khi một tờ đã hiện rõ, tờ tiếp theo bắt đầu với hướng nghiêng và nhịp riêng. Cả bốn tờ dừng sau khoảng 5,1 giây.

Bốn tờ giấy và bóng đổ dùng chung mặt nạ `public/assets/shapes/hp4-hanging-papers/hp4-paper.svg`. Sửa màu, mô tả đầy đủ, mô tả ngắn cho điện thoại và React Icons trong `src/components/shapes/hp4-hanging-papers/HangingPapers.tsx`. Chỉnh góc, thời lượng và thời điểm bắt đầu trong `hanging-papers.css` cùng thư mục.

## CL4 — Cỏ bốn lá SWOT

[Xem riêng CL4](http://localhost:3210/shapes/cl4-swot-clover) hoặc [xem trong Phần 2](http://localhost:3210/phan-2#cl4-swot-clover). Bốn lá bay vào từ bốn hướng, đổi độ cao, lật mặt rồi ghép lại thành cỏ bốn lá. Khi cả bốn lá đã vào vị trí, từng nhãn và chữ tương ứng ở tâm hiện dần. Hiệu ứng kéo dài 4,51 giây.

Ba mặt nạ SVG trong `public/assets/shapes/cl4-swot-clover/` tạo dáng lá, góc tư và hình tròn ở tâm. Chỉnh màu, chữ và vị trí trong `src/components/shapes/cl4-swot-clover/SwotClover.tsx`. Chỉnh quỹ đạo và nhịp lật của từng lá trong `swot-clover.css` cùng thư mục.

## SC6 — Vali sáu ngăn

[Xem riêng SC6](http://localhost:3210/shapes/sc6-suitcase) hoặc [xem cuối Phần 2](http://localhost:3210/phan-2#sc6-suitcase). Cả vali rơi thẳng xuống trong 0,72 giây. Tay cầm dừng lại, thân vali cùng khóa và sáu ngăn đung đưa quanh điểm treo trong 1,84 giây. Thứ tự các ngăn từ trái sang phải là 01–02–03 ở trên và 06–05–04 ở dưới.

Bốn mặt nạ mới trong `public/assets/shapes/sc6-suitcase/` tạo nắp và đáy. Vali dùng chung mặt nạ tay cầm và khóa với SC4. Chỉnh màu, React Icons, nội dung đầy đủ và bản rút gọn cho điện thoại trong `src/components/shapes/sc6-suitcase/SixPanelSuitcase.tsx`. Chỉnh thời gian rơi và góc đung đưa trong `six-panel-suitcase.css` cùng thư mục.

## Một số mẫu trong Phần 1

- Son dưỡng môi (Step Stack) độc lập vẫn ở http://localhost:3210/shapes/step-stack-demo, giữ nguyên hình học SVG và bố cục hai khối chữ.
- AR5 độc lập: http://localhost:3210/shapes/ar5-arrow-ribbon.
- HFR6 độc lập: http://localhost:3210/shapes/hfr6-heartwheel.
- VT4 độc lập: http://localhost:3210/shapes/vt4-tube-ribbon.
- IH8 độc lập: http://localhost:3210/shapes/ih8-heart-elements.

## Kiểm tra

```sh
npm run typecheck
npm run build
```

Để đo thời gian chuyển phần, chạy `npm run build` rồi `npm start`. Mở terminal khác và chạy `node scripts/check-responsive.mjs`. Bài kiểm tra bấm Phần 2 rồi quay về Phần 1, ghi thời gian hiển thị mẫu đầu tiên, kiểm tra chiều cao trang và cuộn qua đủ 46 mẫu.

Chạy `node scripts/check-auto-motion.mjs` trên cùng máy chủ để kiểm tra từng lượt cuộn, mốc 60 giây, màn hình điện thoại cao và chế độ giảm chuyển động của hai phần.

## CS5 — Năm thanh trụ ngang

- Route riêng: `/shapes/cs5-cylinder-steps`. Component `<Cs5CylinderSteps />` được nối sau HB4, là mẫu thứ **34** trên trang chủ.
- Giữ bố cục ảnh **602 × 612**: năm khung chú thích bên trái, icon đúng loại, nét nối/chấm tròn ở giữa và năm thanh trụ dài bằng nhau bên phải. Dải số **01–05** trong suốt dịch dần sang phải. Nền module và lòng khung chú thích trong suốt.
- Component/config/CSS: `src/components/shapes/cs5-cylinder-steps/`. Tài nguyên: `public/assets/shapes/cs5-cylinder-steps/`. Giữ nguyên hai SVG mới `shape 1(1).svg`, `shape 2(1).svg` trong `originals/`; mask dùng path/ellipse/rect nguồn và phép chia lát để giữ đầu trụ, mặt elip và mép lõm đúng tỉ lệ ảnh.
- Hoạt cảnh riêng: nét nối chạy từ trái sang phải, thân trụ mở ngang, dải số trượt đến vị trí riêng từng hàng, số rõ dần rồi icon nhấn nhẹ. Khi chạy xong, cả năm dải giữ nguyên trạng thái cuối.
- Năm hàng giữ nguyên quan hệ trái–phải trên điện thoại; nội dung ngắn thay mô tả dài dưới 600px. Có `mask` và `-webkit-mask`, typography theo container, tên truy cập đầy đủ và phím điều hướng. Click/Enter/Space chọn hoặc bỏ chọn; mũi tên/Home/End đổi focus, Escape bỏ chọn.
- Tái tạo tài nguyên: `node scripts/generate_cs5_assets.mjs`. Đổi chữ/màu trong config không cần tạo lại mask. Không thêm dependency.

Xem [tài liệu CS5](docs/CS5_CYLINDER_STEPS.md) để đối chiếu tọa độ, ánh xạ SVG nguồn và cách kiểm tra.

## HB4 — Bốn banner móc treo

- Xem riêng: http://localhost:3210/shapes/hb4-hanger-banners. HB4 được nối sau KC3, là mẫu thứ **33** trên trang chủ.
- Giữ bố cục bốn móc treo **thấp–cao–thấp–cao**, banner đáy tròn, số 01–04 và các icon đầu người/bóng đèn, hai bánh răng, dữ liệu, bia có mũi tên. Canvas triển khai **735 × 400**, tối đa rộng **1.320px**; nền trong suốt, tiêu đề kế thừa màu chữ của trang và màu riêng cho từng cột.
- Component, CSS và cấu hình: `src/components/shapes/hb4-hanger-banners/`. Sửa nội dung và màu trong `hb4-hanger-banners.config.ts`; vị trí, kích thước và các lớp mask nằm trong `hb4-hanger-banners.css`.
- Hai SVG được giữ nguyên byte trong `public/assets/shapes/hb4-hanger-banners/originals/`. Ba mask dùng lại path/circle gốc: móc treo từ `shape 2.svg`, thân banner và đĩa icon từ `shape 1.svg`. Thân được xoay −90° rồi cắt phần chữ nhật dư để giữ đáy tròn; `manifest.json` ghi nguồn, phép biến đổi và SHA-256. Tái tạo bằng `node scripts/generate_hb4_assets.mjs` từ thư mục gốc repo.
- Hoạt cảnh riêng: cả cụm móc/banner đung đưa quanh điểm treo, thân mở từ trên xuống, chữ hiện dần và icon vào sau. Cả cụm dừng sau khi xuất hiện. Dùng engine WAAPI hiện có, cùng cơ chế pause/resume, dừng ngoài màn hình và reduced motion.
- Giữ bốn cột ở mọi chiều rộng. Từ **600px trở xuống**, mô tả ngắn thay mô tả dài; tên truy cập của nút vẫn chứa đầy đủ nội dung. Chữ nhỏ trên điện thoại là đánh đổi để giữ bố cục tham chiếu; người dùng vẫn có thể pinch-zoom. Có cả `mask` và `-webkit-mask`, không cần thư viện mới hoặc JavaScript đo layout.
- Click/chạm/Enter/Space để chọn hoặc bỏ chọn; Tab, ←/→/↑/↓, Home/End để chuyển focus; Escape bỏ chọn và giữ focus. Móc, thân và vùng bấm cùng chuyển động; hình/chữ vẫn hiển thị khi không chạy JavaScript.

Xem [tài liệu HB4](docs/HB4_HANGER_BANNERS.md) để đối chiếu tọa độ, tài nguyên, cách tùy chỉnh và các bước kiểm tra.

## LM6 — Cấp độ & cột mốc (shape 1)

- Xem riêng: http://localhost:3210/shapes/lm6-levels-marks; mẫu thứ 17, sau PB4 trên trang chủ.
- Giữ bố cục ảnh 960 × 720 nhưng **bỏ dòng tiêu đề “Levels And Marks – 6 Stages”** vì trùng với nội dung infographic; canvas cắt còn **960 × 610** (bỏ 110px trên, không giữ dải trắng của tiêu đề). Còn lại: sáu khối mũi tên nối ngang, cạnh vát đen, số 1–6, phản chiếu ngắn phía dưới và chú thích xen kẽ (1/3/5 trên, 2/4/6 dưới). Nền toàn bộ trắng, không chuyển thành danh sách/cột trên điện thoại; tên vùng vẫn đọc được nhờ `aria-label` trên `<section>`.
- Component, CSS và cấu hình nội dung/màu: `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/lm6-levels-marks/`. Canvas tối đa 1320px. Nội dung tiếng Việt; `FaCircle` từ `react-icons/fa6` giữ dấu đầu dòng nhỏ như ảnh, không thêm icon lớn làm đổi bố cục.
- Tài nguyên: `/Users/dangquangminh/Desktop/code_all_shape/public/assets/shapes/lm6-levels-marks/`. Hai SVG Illustrator được lưu nguyên byte trong `originals`, ảnh JPG và SHA-256 trong `manifest.json`. Bốn mặt của SVG 1 được tách thành mask, SVG 2 làm mặt phản chiếu; path/polygon giữ nguyên. CSS tạo khe trắng chéo giữa các khối và tô gradient.
- Tái tạo mask: `node /Users/dangquangminh/Desktop/code_all_shape/scripts/generate_lm6_assets.mjs`. Không phụ thuộc thư mục nhập `shape 1` sau khi di chuyển tài nguyên.
- Responsive dùng phần trăm, em, `min`/`clamp`, media queries và cả `-webkit-mask`; không phụ thuộc container queries, `cqw`, `:has`, `dvh` hoặc JS đo kích thước. Dưới 601px dùng nội dung rút gọn, tên truy cập của nút vẫn giữ đầy đủ nội dung. Cho phép pinch-zoom; trên điện thoại chữ nhỏ để bảo toàn bố cục sáu giai đoạn.
- Click/chạm chọn một giai đoạn, click lại để bỏ chọn. Tab/←/→/Home/End điều hướng, Enter/Space chọn, Escape bỏ chọn và giữ focus. Có focus ring và reduced-motion. Hình/chữ vẫn hiển thị khi tắt JavaScript.
- Kiểm thử riêng: `node /Users/dangquangminh/Desktop/code_all_shape/scripts/check-lm6.mjs` (Node 22+, Chrome và server đang chạy). Có `TEST_BASE`, `TEST_OUTPUT`, `CHROME_BIN`; ảnh/kết quả mặc định `/tmp/lm6-check/`. Phủ 320–1920px, breakpoint 600/601, iPhone 7 Plus 414 × 736 / 736 × 414, tràn chữ/hình, tọa độ bố cục, chạm/phím, zoom, SSR và mask tiền tố.
- `scripts/check-responsive.mjs` kiểm tra điều hướng, số mẫu Phần 1, bố cục một số mẫu cũ và hiệu ứng HC4 ở Phần 2. Kiểm tra fallback bằng Chrome **không thay thế Safari/iPhone thật**; trước phát hành cần kiểm tra thiết bị thật (dọc/ngang, cuộn tới chú thích cuối, zoom, chạm, trình duyệt trong ứng dụng).

## PN10 — Chai bút & năm mũi tên (shape 15)

- Xem riêng: http://localhost:3210/shapes/pn10-pencil-ribbon; theme đỏ/bạc: http://localhost:3210/shapes/pn10-pencil-ribbon?theme=silver-red.
- PN10 được thêm cuối trang chủ, không thay thế các mẫu trước. Giữ nền trắng, không dựng tiêu đề hoặc năm cột chú thích của ảnh tham chiếu.
- Component, CSS và config nội dung/màu: `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/pn10-pencil-ribbon/`.
- 11 SVG mask chuẩn hóa + 11 bản gốc + manifest: `/Users/dangquangminh/Desktop/code_all_shape/public/assets/shapes/pn10-pencil-ribbon/`.
- Icon dùng `react-icons/fa6`. Có hover/focus, chọn bằng chuột/chạm/bàn phím, phím ↑/↓/Home/End/Escape và giảm chuyển động.

## CB5 — Bảng kẹp & năm bước phát triển (shape 25)

- Xem riêng: http://localhost:3210/shapes/cb5-clipboard; mẫu thứ 14 trên trang chủ.
- Chỉ giữ infographic chính: 5 mũi tên hướng trái, bảng checklist chồng phía phải và kẹp kim loại có lỗ treo phía trên. Đã bỏ tiêu đề “business infographic” và hai hàng icon trang trí, không giữ khoảng trống của hai phần này. Nền ngoài luôn trắng; nội dung tiếng Việt.
- Component/CSS: `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/cb5-clipboard/`.
- 5 SVG mask và 5 bản SVG gốc: `/Users/dangquangminh/Desktop/code_all_shape/public/assets/shapes/cb5-clipboard/`. Path mũi tên được hợp nhất để bỏ đường nối khử răng cưa; các shape khác chỉ crop viewBox, không vẽ lại path.
- Hình giữ tỉ lệ trên mobile, không đổi thành bố cục cột. Dùng phần trăm, em, media queries và `-webkit-mask`; không cần container queries, `cqw` hay JS để tính kích thước. Mobile dùng mô tả ngắn; tên truy cập của nút giữ nội dung đầy đủ. Có thể pinch-zoom để đọc chữ nhỏ trong infographic.
- Icon dùng `react-icons/fa6`; chạm/click để chọn, Tab/↑/↓/Home/End để điều hướng, Enter/Space để chọn, Escape bỏ chọn mà giữ focus. Tôn trọng reduced motion.
- Kiểm thử riêng (Node 22+, Chrome, server đang chạy): `node /Users/dangquangminh/Desktop/code_all_shape/scripts/check-cb5.mjs`. Có `TEST_BASE`, `TEST_OUTPUT`, `CHROME_BIN`; ảnh/kết quả mặc định tại `/tmp/cb5-check/`.
- Thư mục tài liệu nguồn shape 25 được xoá sau khi tích hợp; ứng dụng chỉ dùng tài nguyên trong public, không phụ thuộc thư mục nguồn.

## TC5 — Năm cúp thành tựu (shape 12)

- Xem riêng: http://localhost:3210/shapes/tc5-trophy-cups; mẫu thứ 15 ở cuối trang chủ.
- Giữ bố cục tham chiếu 715 × 500: năm cúp nối ngang, quai có khoảng trắng phân lớp, thân có mảng chéo, bệ STEP 01–05 và năm cụm chữ phía dưới. Đã bỏ cụm tiêu đề “Thành tựu”, mô tả ngắn và bục vinh danh phía trên bên phải; giữ nguyên vị trí, kích thước năm cúp và nền trắng.
- Component/CSS/config: `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/tc5-trophy-cups/`.
- Hai SVG mask + hai SVG gốc byte-for-byte: `/Users/dangquangminh/Desktop/code_all_shape/public/assets/shapes/tc5-trophy-cups/`. Chỉ crop viewBox; giữ nguyên cả hai path trong mỗi SVG. Tái tạo mask: `node /Users/dangquangminh/Desktop/code_all_shape/scripts/generate_tc5_assets.mjs`.
- `react-icons/fa6` và `react-icons/lu`, không thêm thư viện. Chạm/Enter/Space để chọn; Tab/←/→/Home/End điều hướng, Escape bỏ chọn mà giữ focus. Hover và chọn không dịch chuyển hình học.
- Giữ năm cúp trên một hàng ở mobile; chữ mô tả ngắn thay cho mô tả dài, nội dung đầy đủ vẫn nằm trong tên truy cập của nút. Chữ nhỏ là đánh đổi của bố cục infographic cố định; pinch-zoom luôn được phép. Không dùng `cqw`, `@container`, `dvh` hoặc JS để tính kích thước; có `-webkit-mask` cho iOS 15.
- Kiểm thử: `node /Users/dangquangminh/Desktop/code_all_shape/scripts/check-tc5.mjs` (Node 22+, Chrome, server đang chạy). Có `TEST_BASE`, `TEST_OUTPUT`, `CHROME_BIN`; mặc định ghi kết quả vào `/tmp/tc5-check/`.
- Kiểm thử gồm 320–1440 px, iPhone 7 Plus dọc/ngang (414 × 736, 736 × 414), font hệ thống, chỉ dùng mask có tiền tố WebKit, bàn phím, chạm, zoom 200%, reduced motion, SSR không JavaScript và kiểm tra path SVG không bị thay đổi. Đây là kiểm thử Chrome, không phải xác nhận chạy trên iPhone thật.
- Thư mục tài liệu nguồn shape 12 trong dự án được xoá sau khi tích hợp và đối chiếu SVG. Ứng dụng không tham chiếu thư mục này.

## PB4 — Bình bơm bốn bước chăm sóc da (shape 29)

- Xem riêng: http://localhost:3210/shapes/pb4-pump-bottle; mẫu thứ 16 cuối trang chủ.
- Giữ artboard 525 × 350, nắp bơm xanh ngọc, thân bình tròn bốn dải màu 01–04, cung nối và bốn chấm/chú thích bên phải, bóng đổ mỏng và nền trắng. Nội dung tiếng Việt và icon `react-icons/lu`, không thêm thư viện.
- Kích thước hiển thị tối đa 1.320 × 880px (tăng 20% so với bản 1.100px), giữ nguyên tỉ lệ bình/cung nối. Số, tiêu đề, mô tả, icon và chấm nối tăng riêng để dễ đọc hơn; mô tả mobile 9–12px và vẫn cho phép pinch-zoom.
- Component/CSS/config: `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/pb4-pump-bottle/`.
- Sáu SVG mask và bản gốc byte-for-byte cùng ảnh tham chiếu nằm tại `/Users/dangquangminh/Desktop/code_all_shape/public/assets/shapes/pb4-pump-bottle/`. Crop viewBox, không vẽ lại path. Bốn dải được đặt riêng và cắt bởi mask thân bình; hình học SVG nguồn có sai khác nhỏ so với ảnh raster tham chiếu.
- Tái tạo mask: `node /Users/dangquangminh/Desktop/code_all_shape/scripts/generate_pb4_assets.mjs` (không cần thư mục nguồn `shape 29`).
- Bố cục vẫn ngang ở mobile, dùng mô tả ngắn dễ đọc hơn; tên truy cập giữ nội dung đầy đủ. Click/chạm/Enter/Space để chọn, Tab/↑/↓/Home/End để điều hướng, Escape bỏ chọn. Hỗ trợ reduced motion, SSR và pinch-zoom.
- CSS dùng phần trăm/em và `-webkit-mask`, không phụ thuộc `cqw` hoặc container queries. Giống các mẫu toàn chiều rộng khác, font dự phòng tính theo viewport; nếu nhúng vào sidebar hẹp cần điều chỉnh theo host.
- Kiểm thử: `node /Users/dangquangminh/Desktop/code_all_shape/scripts/check-pb4.mjs` (Node 22+, Chrome, server đang chạy), có `TEST_BASE`, `TEST_OUTPUT`, `CHROME_BIN`; kết quả/ảnh ở `/tmp/pb4-check/`.
- Kiểm thử Chrome ở 320–1920px, gồm iPhone 7 Plus 414 × 736 và 736 × 414, ngưỡng chuyển nội dung 600/601px và giới hạn canvas 1.320px. Kiểm tra kích thước chữ/icon/chấm nối, không chồng chữ, mask có tiền tố WebKit, bàn phím/chạm/zoom, reduced motion, SSR và đối chiếu path. Đây không phải Safari/iPhone thật; cần kiểm tra trên thiết bị thật trước phát hành.
- Thư mục nguồn `shape 29` được xóa sau khi lưu tài nguyên và kiểm tra; ứng dụng không phụ thuộc vào thư mục này.

## Responsive trên iPhone / iOS 15

- iPhone 7 Plus chạy tối đa iOS 15; Safari/WebView trên iOS này không hỗ trợ `@container`, `container-type` và `cqw` (Safari 16 mới hỗ trợ). Chỉ đổi chiều rộng trong Chrome DevTools không phát hiện được lỗi này.
- Các stylesheet dùng `cqw` phải có giá trị `calc(... * var(--<module>-cqw))` trước khai báo hiện đại. Biến dự phòng tính theo chiều rộng viewport, padding và giới hạn artboard của từng module. Riêng GB5 có hai hệ đơn vị riêng: toàn sân khấu và từng hộp quà.
- Các breakpoint `@container` có bản `@media` trong `@supports not (container-type: inline-size)`. Khi sửa layout phải cập nhật cả hai. Fallback CSS này dành cho các section toàn chiều rộng hiện tại; nếu nhúng vào sidebar hẹp trên trình duyệt cũ cần điều chỉnh kích thước dự phòng theo host.
- `text-size-adjust: 100%` ngăn Safari tự phóng chữ trong hình; không dùng `user-scalable=no` hoặc khóa mức zoom.
- Chạy server rồi kiểm tra bằng Node 22+ và Chrome có sẵn:
  ```bash
  cd /Users/dangquangminh/Desktop/code_all_shape
  npm run dev
  # Terminal khác:
  node /Users/dangquangminh/Desktop/code_all_shape/scripts/check-responsive.mjs
  # Kiểm tra production đã bật ở cổng khác:
  TEST_BASE=http://localhost:3212 node /Users/dangquangminh/Desktop/code_all_shape/scripts/check-responsive.mjs
  ```
- Có thể đặt `CHROME_BIN`, `TEST_WIDTHS`, `TEST_MODES` và `TEST_OUTPUT`. Mặc định kiểm tra 320–1440px, cả CSS hiện đại và CSS bỏ các tính năng chưa có trên iOS 15; ảnh/kết quả ở `/tmp/shape-responsive-check/`.
- Đây là kiểm tra hồi quy bằng Chrome CDP, **không phải máy ảo iOS**. Trước phát hành cần kiểm tra Safari và trình duyệt trong Messenger trên iPhone thật, cả dọc/ngang, zoom, cuộn, chạm chọn và sau khi tải lại bản deploy mới.

## Các file chính

Với workspace hiện tại `/Users/dangquangminh/Desktop/code_all_shape`:

- `/Users/dangquangminh/Desktop/code_all_shape/public/assets/shapes/step-stack-demo/`: ba SVG `ssd-stack-top.svg`, `ssd-stack-mid.svg`, `ssd-stack-base.svg`.
- `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/step-stack-demo/StepStackDemo.tsx`: component và liên kết hover/focus.
- `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/step-stack-demo/step-stack-demo.css`: hình học, mask, màu và responsive.
- `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/step-stack-demo/step-stack-demo.config.ts`: số và nội dung.

Không có alias SVG hoặc tùy chọn đảo thứ tự. Bản desktop giữ tháp bên trái và hai khối chữ so le bên phải; trên mobile chữ chuyển xuống dưới để dễ đọc. Không sử dụng ảnh hay khối nội dung ở góc phải dưới của ảnh tham chiếu.

## AR5 — Arrow Ribbon

- SVG đặt trực tiếp trong folder riêng: `/Users/dangquangminh/Desktop/code_all_shape/public/assets/shapes/ar5-arrow-ribbon/`, không thêm thư mục con.
- Component, CSS, icon và cấu hình nội dung: `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/ar5-arrow-ribbon/`.
- Năm hàng độc lập: đỏ, vàng, lục, lam ngọc, tím; huy hiệu bạc, tab số 01–05, năm SVG icon inline. Nội dung tiếng Việt mẫu sửa trong `ar5-arrow-ribbon.config.ts` tại folder component trên.
- Đã có đủ ba SVG shape gốc trong folder AR5; giữ nguyên path và crop viewBox theo bounds thực tế. Server bật mask từ file có sẵn; CSS chỉ làm dự phòng khi file thiếu hoặc không đọc được. Production có thể cần restart/redeploy để phục vụ public file mới.
- Hover, focus, chạm chỉ highlight trong AR5; phím ↑/↓, Home/End đổi hàng; Escape bỏ highlight nhưng giữ focus. Giảm chuyển động theo hệ thống.
- Mobile dưới 640px ẩn số lớn bên phải, giữ tab số và icon; chữ không bị mask hay cắt. Section có thể cao hơn viewport để giữ đủ 5 hàng dễ đọc.
- Component nhận `theme="silver-red"` và `clean` nếu cần đổi sang bạc/đỏ hoặc nền trắng; mặc định giữ 5 màu theo ảnh. Không có nút điều khiển theme trên giao diện.
- Không thêm Blade, jQuery, thư viện icon hay font bên ngoài: tích hợp bằng Next.js/React sẵn có.

## HFR6 — Heartwheel

- Bảy file SVG chuẩn hóa (`viewBox="0 0 640 640"`) đặt trực tiếp trong `/Users/dangquangminh/Desktop/code_all_shape/public/assets/shapes/hfr6-heartwheel/`: `hfr6-sector-01-north.svg` … `hfr6-sector-06-north-west.svg` và `hfr6-core-heart.svg`.
- Component, CSS và cấu hình nội dung + 6 icon inline: `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/hfr6-heartwheel/`.

## VT4 — Tube Ribbon

- Bảy file SVG mask đặt trực tiếp trong `/Users/dangquangminh/Desktop/code_all_shape/public/assets/shapes/vt4-tube-ribbon/`.
- Component, CSS và cấu hình: `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/vt4-tube-ribbon/`.

## IH8 — Heart Elements

- Chín file SVG mask (8 mảnh ghép trái tim + 1 lõi tim trắng) đặt trực tiếp trong `/Users/dangquangminh/Desktop/code_all_shape/public/assets/shapes/ih8-heart-elements/`: `ih8-heart-crown-left.svg`, `ih8-heart-crown-right.svg`, `ih8-heart-shoulder-left.svg`, `ih8-heart-shoulder-right.svg`, `ih8-heart-curve-left.svg`, `ih8-heart-curve-right.svg`, `ih8-heart-point-left.svg`, `ih8-heart-point-right.svg` và `ih8-core-heart-surface.svg`.
- Component, CSS và cấu hình (kèm vector Font Awesome Free 6.7.2): `/Users/dangquangminh/Desktop/code_all_shape/src/components/shapes/ih8-heart-elements/`.
