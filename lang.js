(function () {
  'use strict';

  const STORAGE_KEY = 'site_lang';
  const SUPPORTED_LANGS = ['vi', 'en', 'zh'];
  const DEFAULT_LANG = 'vi';

  const LANG_META = {
    vi: { code: 'VI', label: 'Tiếng Việt' },
    en: { code: 'EN', label: 'English' },
    zh: { code: 'ZH', label: '简体中文' }
  };

  /* Từ điển đa ngôn ngữ dùng chung */
  const translations = {
    vi: {
      'brand.name': 'AZURE VIETNAM',
      'brand.tagline': 'Hành Trình Tinh Hoa',

      'nav.home': 'Trang chủ',
      'nav.north': 'Miền Bắc',
      'nav.central': 'Miền Trung',
      'nav.south': 'Miền Nam',
      'nav.vouchers': 'Ưu đãi',
      'nav.contact': 'Liên hệ',
      'nav.cartAria': 'Xem giỏ tour',
      'nav.login': 'Đăng nhập',
      'nav.register': 'Đăng ký',
      'nav.menuOpen': 'Mở menu điều hướng',
      'nav.menuClose': 'Đóng menu điều hướng',

      'common.viewDetails': 'Xem chi tiết',
      'common.addToCart': 'Thêm vào giỏ',
      'common.bookNow': 'Đặt tour ngay',
      'common.exploreNow': 'Khám phá ngay',
      'common.viewAll': 'Xem tất cả',
      'common.fromPrice': 'Giá từ',
      'common.perGuest': '/ khách',
      'common.hotBadge': 'Nổi bật',
      'common.newBadge': 'Mới',
      'common.saveFavorite': 'Lưu yêu thích',
      'common.days': 'Ngày',
      'common.nights': 'Đêm',
      'common.reviews': 'đánh giá',
      'common.regionNorth': 'Miền Bắc',
      'common.regionCentral': 'Miền Trung',
      'common.regionSouth': 'Miền Nam',

      'toast.addedToCart': 'Đã thêm tour vào giỏ hành trình của bạn.',
      'toast.copiedCode': 'Đã sao chép mã ưu đãi vào bộ nhớ tạm!',
      'toast.wishlistAdded': 'Đã lưu tour vào danh sách yêu thích.',
      'toast.wishlistRemoved': 'Đã bỏ tour khỏi danh sách yêu thích.',
      'toast.newsletterSuccess': 'Cảm ơn bạn đã đăng ký nhận bản tin độc quyền!',
      'toast.newsletterInvalid': 'Vui lòng nhập địa chỉ email hợp lệ.',
      'toast.loginRequired': 'Vui lòng đăng nhập để thêm tour vào giỏ và tiến hành đặt chỗ!',

      'music.playing': 'Đang phát',
      'music.paused': 'Tạm dừng',
      'music.tapToPlay': 'Bấm để nghe nhạc',
      'music.toggleAria': 'Phát hoặc tạm dừng nhạc nền',
      'music.volumeAria': 'Điều chỉnh âm lượng nhạc nền',
      'music.track.home': 'Hello Vietnam — Giai điệu Việt Nam',
      'music.track.bac': 'Âm Vang Miền Bắc — Hà Nội & Vịnh Di Sản',
      'music.track.trung': 'Khúc Ca Miền Trung — Di Sản & Biển Xanh',
      'music.track.nam': 'Sắc Nắng Phương Nam — Sông Nước Hữu Tình',

      'footer.desc':
        'Kiến tạo những hành trình du lịch bản địa tinh tế, tôn vinh vẻ đẹp thiên nhiên, chiều sâu văn hóa và nghệ thuật ẩm thực Việt Nam.',
      'footer.colExplore': 'Khám Phá Miền Đất',
      'footer.colSupport': 'Hỗ Trợ Du Khách',
      'footer.colContact': 'Kết Nối & Bản Tin',
      'footer.linkBooking': 'Đặt tour trực tuyến',
      'footer.linkCart': 'Giỏ hành trình',
      'footer.linkVouchers': 'Kho mã ưu đãi',
      'footer.linkContact': 'Tư vấn riêng 24/7',
      'footer.address': 'Tầng 12, Số 88 Đồng Khởi, Quận 1, TP. Hồ Chí Minh',
      'footer.phone': '1900 6886 (08:00 – 22:00)',
      'footer.email': 'concierge@azurevietnam.vn',
      'footer.newsletterPlaceholder': 'Nhập email nhận ưu đãi riêng...',
      'footer.newsletterBtn': 'Đăng ký',
      'footer.copyright': '© 2026 AZURE VIETNAM. Bảo lưu mọi quyền.',
      'footer.privacy': 'Chính sách bảo mật',
      'footer.terms': 'Điều khoản dịch vụ',

      'policy.pageTitle': 'Điều Khoản & Chính Sách — AZURE VIETNAM',
      'policy.tabTerms': 'Điều khoản dịch vụ',
      'policy.tabPrivacy': 'Chính sách bảo mật',
      'policy.terms.title': 'Điều khoản dịch vụ',
      'policy.terms.intro':
        'Các quy định dưới đây áp dụng cho người dùng khi xem thông tin tour, nhận mã giảm giá và đặt hành trình trên website AZURE VIETNAM.',
      'policy.terms.s1Title': '1. Thông tin tour và đặt chỗ',
      'policy.terms.s1Li1':
        'Website giới thiệu 15 hành trình du lịch tại ba miền Bắc, Trung, Nam kèm lịch trình, điểm đến và mức giá tham khảo.',
      'policy.terms.s1Li2':
        'Người dùng cần nhập đúng họ tên, email và số điện thoại khi điền biểu mẫu đặt tour hoặc gửi yêu cầu liên hệ.',
      'policy.terms.s2Title': '2. Giá vé và mã giảm giá',
      'policy.terms.s2Li1':
        'Giá niêm yết trên mỗi hành trình tính cho 1 người lớn. Vé trẻ em tính bằng 70% giá người lớn.',
      'policy.terms.s2Li2':
        'Khi đổi ngôn ngữ trên thanh menu (VI, EN, ZH), mức giá sẽ tự động quy đổi sang VNĐ, USD hoặc CNY.',
      'policy.terms.s2Li3':
        'Mỗi lần đặt chỉ áp dụng 1 mã giảm giá còn hạn sử dụng.',
      'policy.terms.s3Title': '3. Quy định đổi lịch và hủy tour',
      'policy.terms.s3Li1':
        'Điều kiện đổi ngày khởi hành, mức phí hủy và thời hạn báo trước được quy định riêng cho từng hành trình, tùy theo lịch trình, phương tiện di chuyển và nơi lưu trú của tour đó.',
      'policy.terms.s3Li2':
        'Người dùng vui lòng xem chi tiết tại mục <strong>Lưu ý</strong> trên trang chi tiết của từng tour trước khi đặt chỗ.',
      'policy.terms.s3Li3':
        'Nếu cần đổi ngày hoặc hủy hành trình, bạn có thể gửi yêu cầu qua trang <a href="contact.html" class="policy-link">Liên hệ</a> hoặc gọi hotline 1900 6886 để được hỗ trợ theo đúng quy định của tour đã chọn.',
      'policy.terms.s4Title': '4. Ghi chú về website',
      'policy.terms.s4Li1':
        'Trang web là đồ án học phần Thiết kế Web. Các mức giá, mã ưu đãi và bước thanh toán trên trang chỉ dùng để chạy thử giao diện, không phát sinh giao dịch thật.',
      'policy.privacy.title': 'Chính sách bảo mật',
      'policy.privacy.intro':
        'Mục này nêu rõ những thông tin được thu thập khi bạn dùng trang web và cách dữ liệu được lưu trên trình duyệt.',
      'policy.privacy.s1Title': '1. Dữ liệu người dùng nhập',
      'policy.privacy.s1Li1':
        'Thông tin cá nhân điền ở trang Đăng nhập, Đăng ký, Liên hệ và bước thanh toán (họ tên, email, số điện thoại, ghi chú).',
      'policy.privacy.s1Li2':
        'Các lựa chọn trong quá trình xem web như ngôn ngữ đang dùng, danh sách tour đã lưu yêu thích và tour trong giỏ.',
      'policy.privacy.s2Title': '2. Cách lưu trữ',
      'policy.privacy.s2Li1':
        'Giỏ hành trình, Hành trình yêu thích và tùy chọn ngôn ngữ được lưu trực tiếp trên trình duyệt của bạn bằng <code>localStorage</code>.',
      'policy.privacy.s2Li2':
        'Tên tài khoản sau khi đăng nhập được lưu tạm bằng <code>sessionStorage</code> và tự xóa khi bạn đăng xuất hoặc đóng trình duyệt.',
      'policy.privacy.s2Li3':
        'Website không gửi dữ liệu lên máy chủ ngoài và không chia sẻ cho bên thứ ba.',
      'policy.privacy.s3Title': '3. Hỗ trợ và phản hồi',
      'policy.privacy.s3Li1':
        'Nếu cần giải đáp thêm, bạn có thể gửi tin nhắn qua mục <a href="contact.html" class="policy-link">Liên hệ</a> hoặc gửi email về concierge@azurevietnam.vn.',

      'logout.title': 'Xác nhận đăng xuất',
      'logout.message': 'Bạn có muốn đăng xuất không?',
      'logout.cancel': 'Hủy',
      'logout.confirm': 'Đăng xuất',
      'logout.toastSuccess': 'Đã đăng xuất thành công.',
      'auth.err.accountNotFound': 'Tài khoản chưa được đăng ký. Vui lòng đăng ký trước.',
      'auth.err.wrongPassword': 'Mật khẩu không chính xác.',
      'vc.ui.loginRequired': 'Vui lòng đăng nhập để lưu mã ưu đãi!',
      'vc.ui.removedToast': 'Đã gỡ mã ưu đãi khỏi ví của bạn.',
      'cart.savedVouchersTitle': 'Voucher đã lưu',
      'cart.savedVouchersSub': 'Các mã ưu đãi bạn đã lưu từ Kho ưu đãi để áp dụng nhanh cho đơn hành trình.',
      'cart.savedVouchersEmpty': 'Bạn chưa lưu mã ưu đãi nào. Khám phá Kho ưu đãi để lưu mã giảm giá cho chuyến đi sắp tới.',
      'cart.savedVouchersExploreBtn': 'Khám phá kho ưu đãi',
      'cart.savedVoucherApply': 'Áp dụng',
      'cart.savedVoucherApplied': 'Đang áp dụng',
      'cart.savedVoucherRemove': 'Xóa',
      'cart.savedVoucherEmptyCart': 'Hãy thêm ít nhất 1 hành trình vào giỏ trước khi áp dụng mã ưu đãi.'
    },

    en: {
      'brand.name': 'AZURE VIETNAM',
      'brand.tagline': 'Curated Journeys',

      'nav.home': 'Home',
      'nav.north': 'Northern',
      'nav.central': 'Central',
      'nav.south': 'Southern',
      'nav.vouchers': 'Offers',
      'nav.contact': 'Contact',
      'nav.cartAria': 'View tour cart',
      'nav.login': 'Sign In',
      'nav.register': 'Sign Up',
      'nav.menuOpen': 'Open navigation menu',
      'nav.menuClose': 'Close navigation menu',

      'common.viewDetails': 'View Details',
      'common.addToCart': 'Add to Cart',
      'common.bookNow': 'Book Now',
      'common.exploreNow': 'Explore Now',
      'common.viewAll': 'View All',
      'common.fromPrice': 'From',
      'common.perGuest': '/ guest',
      'common.hotBadge': 'Signature',
      'common.newBadge': 'New',
      'common.saveFavorite': 'Save to wishlist',
      'common.days': 'Days',
      'common.nights': 'Nights',
      'common.reviews': 'reviews',
      'common.regionNorth': 'Northern Vietnam',
      'common.regionCentral': 'Central Vietnam',
      'common.regionSouth': 'Southern Vietnam',

      'toast.addedToCart': 'Tour has been added to your itinerary cart.',
      'toast.copiedCode': 'Voucher code copied to clipboard!',
      'toast.wishlistAdded': 'Saved tour to your favorites.',
      'toast.wishlistRemoved': 'Removed tour from your favorites.',
      'toast.newsletterSuccess': 'Thank you for subscribing to our private dispatches!',
      'toast.newsletterInvalid': 'Please enter a valid email address.',
      'toast.loginRequired': 'Please sign in to add tours to your cart and proceed to booking!',

      'music.playing': 'Now Playing',
      'music.paused': 'Paused',
      'music.tapToPlay': 'Tap to play music',
      'music.toggleAria': 'Play or pause background music',
      'music.volumeAria': 'Adjust background music volume',
      'music.track.home': 'Hello Vietnam — Acoustic Serenity',
      'music.track.bac': 'Northern Echoes — Hanoi & Heritage Bay',
      'music.track.trung': 'Central Harmony — Ancient Coastline',
      'music.track.nam': 'Southern Breeze — Sunlit Rivers',

      'footer.desc':
        'Crafting refined, culturally immersive journeys that celebrate Vietnam’s breathtaking landscapes, living heritage, and culinary artistry.',
      'footer.colExplore': 'Explore Regions',
      'footer.colSupport': 'Guest Concierge',
      'footer.colContact': 'Connect & Dispatch',
      'footer.linkBooking': 'Online Booking',
      'footer.linkCart': 'Itinerary Cart',
      'footer.linkVouchers': 'Exclusive Offers',
      'footer.linkContact': '24/7 Private Concierge',
      'footer.address': 'Floor 12, 88 Dong Khoi St., District 1, Ho Chi Minh City',
      'footer.phone': '+84 1900 6886 (08:00 – 22:00)',
      'footer.email': 'concierge@azurevietnam.vn',
      'footer.newsletterPlaceholder': 'Enter email for private offers...',
      'footer.newsletterBtn': 'Join',
      'footer.copyright': '© 2026 AZURE VIETNAM. All rights reserved.',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',

      'policy.pageTitle': 'Terms & Privacy Policy — AZURE VIETNAM',
      'policy.tabTerms': 'Terms of Service',
      'policy.tabPrivacy': 'Privacy Policy',
      'policy.terms.title': 'Terms of Service',
      'policy.terms.intro':
        'The following terms apply to guests browsing curated journeys, redeeming promotional vouchers, and booking itineraries on the AZURE VIETNAM website.',
      'policy.terms.s1Title': '1. Journey Information & Reservations',
      'policy.terms.s1Li1':
        'The website showcases 15 curated journeys across Northern, Central, and Southern Vietnam with detailed itineraries, destinations, and reference pricing.',
      'policy.terms.s1Li2':
        'Guests are kindly asked to provide accurate full name, email address, and phone number when submitting booking forms or concierge inquiries.',
      'policy.terms.s2Title': '2. Pricing & Promotional Vouchers',
      'policy.terms.s2Li1':
        'Listed prices on each journey apply to 1 adult guest. Child fares are calculated at 70% of the adult fare.',
      'policy.terms.s2Li2':
        'When switching languages in the navigation bar (VI, EN, ZH), displayed prices are automatically converted into VND, USD, or CNY.',
      'policy.terms.s2Li3':
        'Only one valid promotional voucher code may be applied per reservation.',
      'policy.terms.s3Title': '3. Rescheduling & Cancellation Policy',
      'policy.terms.s3Li1':
        'Departure date changes, cancellation fees, and notice periods are specified individually for each journey according to its itinerary, transportation, and accommodations.',
      'policy.terms.s3Li2':
        'Please review the <strong>Important Notes</strong> section on each tour detail page carefully before confirming your booking.',
      'policy.terms.s3Li3':
        'To request a date change or cancellation, please submit a message via our <a href="contact.html" class="policy-link">Contact</a> page or call our hotline at 1900 6886 for assistance in accordance with your selected tour’s policy.',
      'policy.terms.s4Title': '4. Website Notice',
      'policy.terms.s4Li1':
        'This website is an academic Web Design course project. All displayed prices, voucher codes, and checkout steps are for interface demonstration only and do not process real financial transactions.',
      'policy.privacy.title': 'Privacy Policy',
      'policy.privacy.intro':
        'This policy outlines the information collected during your visit and how preferences are stored locally in your browser.',
      'policy.privacy.s1Title': '1. Information Provided by Guests',
      'policy.privacy.s1Li1':
        'Personal details entered on the Sign In, Sign Up, Contact, and checkout pages (full name, email address, phone number, and special notes).',
      'policy.privacy.s1Li2':
        'Browsing preferences such as selected display language, saved wishlist tours, and journeys added to your itinerary cart.',
      'policy.privacy.s2Title': '2. Local Data Storage',
      'policy.privacy.s2Li1':
        'Your itinerary cart, saved wishlist, and language preferences are stored directly in your browser using <code>localStorage</code>.',
      'policy.privacy.s2Li2':
        'Your signed-in account name is stored temporarily in <code>sessionStorage</code> and is automatically cleared when you sign out or close the browser.',
      'policy.privacy.s2Li3':
        'This website does not transmit your data to external servers and never shares it with third parties.',
      'policy.privacy.s3Title': '3. Support & Inquiries',
      'policy.privacy.s3Li1':
        'For further assistance, please send us a message via the <a href="contact.html" class="policy-link">Contact</a> page or email concierge@azurevietnam.vn.',

      'logout.title': 'Confirm Sign Out',
      'logout.message': 'Are you sure you want to sign out of your account?',
      'logout.cancel': 'Cancel',
      'logout.confirm': 'Sign Out',
      'logout.toastSuccess': 'Signed out successfully.',
      'auth.err.accountNotFound': 'Account is not registered. Please sign up first.',
      'auth.err.wrongPassword': 'Incorrect password.',
      'vc.ui.loginRequired': 'Please sign in to save vouchers!',
      'vc.ui.removedToast': 'Voucher removed from your wallet.',
      'cart.savedVouchersTitle': 'Saved Vouchers',
      'cart.savedVouchersSub': 'Promo codes you saved from our Vouchers hub for quick checkout application.',
      'cart.savedVouchersEmpty': 'You have not saved any vouchers yet. Visit our Vouchers hub to collect exclusive discounts.',
      'cart.savedVouchersExploreBtn': 'Browse Vouchers',
      'cart.savedVoucherApply': 'Apply',
      'cart.savedVoucherApplied': 'Applied',
      'cart.savedVoucherRemove': 'Remove',
      'cart.savedVoucherEmptyCart': 'Please add at least one tour to your cart before applying a voucher.'
    },

    zh: {
      'brand.name': 'AZURE VIETNAM',
      'brand.tagline': '臻选越南之旅',

      'nav.home': '首页',
      'nav.north': '越南北部',
      'nav.central': '越南中部',
      'nav.south': '越南南部',
      'nav.vouchers': '专属优惠',
      'nav.contact': '联系我们',
      'nav.cartAria': '查看行程购物车',
      'nav.login': '登录',
      'nav.register': '注册',
      'nav.menuOpen': '打开导航菜单',
      'nav.menuClose': '关闭导航菜单',

      'common.viewDetails': '查看详情',
      'common.addToCart': '加入行程',
      'common.bookNow': '立即预订',
      'common.exploreNow': '立即探索',
      'common.viewAll': '查看全部',
      'common.fromPrice': '起价',
      'common.perGuest': '/ 人',
      'common.hotBadge': '精选推荐',
      'common.newBadge': '新品',
      'common.saveFavorite': '收藏行程',
      'common.days': '天',
      'common.nights': '晚',
      'common.reviews': '条评价',
      'common.regionNorth': '越南北部',
      'common.regionCentral': '越南中部',
      'common.regionSouth': '越南南部',

      'toast.addedToCart': '已将该线路加入您的行程购物车。',
      'toast.copiedCode': '优惠码已成功复制到剪贴板！',
      'toast.wishlistAdded': '已收藏至您的心愿单。',
      'toast.wishlistRemoved': '已从心愿单中移除。',
      'toast.newsletterSuccess': '感谢订阅我们的专属旅行资讯！',
      'toast.newsletterInvalid': '请输入有效的电子邮箱地址。',
      'toast.loginRequired': '请先登录后再将行程加入购物车或进行预订支付！',

      'music.playing': '正在播放',
      'music.paused': '已暂停',
      'music.tapToPlay': '点击聆听背景音乐',
      'music.toggleAria': '播放或暂停背景音乐',
      'music.volumeAria': '调节背景音乐音量',
      'music.track.home': '你好越南 — 东方韵律',
      'music.track.bac': '北越风华 — 河内与遗产海湾',
      'music.track.trung': '中越古韵 — 碧海与文化遗产',
      'music.track.nam': '南越暖阳 — 诗意水乡',

      'footer.desc':
        '为您匠心打造高端在地旅行体验，深度领略越南的自然奇观、历史文脉与精致美食艺术。',
      'footer.colExplore': '探索越南全境',
      'footer.colSupport': '宾客礼宾服务',
      'footer.colContact': '联系方式与订阅',
      'footer.linkBooking': '在线预订',
      'footer.linkCart': '行程购物车',
      'footer.linkVouchers': '专属优惠券',
      'footer.linkContact': '24小时私人顾问',
      'footer.address': '越南胡志明市第一郡同起街88号12楼',
      'footer.phone': '+84 1900 6886 (08:00 – 22:00)',
      'footer.email': 'concierge@azurevietnam.vn',
      'footer.newsletterPlaceholder': '输入邮箱获取专属礼遇...',
      'footer.newsletterBtn': '订阅',
      'footer.copyright': '© 2026 AZURE VIETNAM. 保留所有权利。',
      'footer.privacy': '隐私政策',
      'footer.terms': '服务条款',

      'policy.pageTitle': '服务条款与隐私政策 — AZURE VIETNAM',
      'policy.tabTerms': '服务条款',
      'policy.tabPrivacy': '隐私政策',
      'policy.terms.title': '服务条款',
      'policy.terms.intro':
        '以下条款适用于用户在 AZURE VIETNAM 网站浏览臻选线路、领取专属优惠码及预订行程的全部过程。',
      'policy.terms.s1Title': '1. 行程信息与预订须知',
      'policy.terms.s1Li1':
        '本网站精选呈现越南北部、中部与南部共 15 条高端旅行线路，附有详细日程安排、目的地介绍及参考价格。',
      'policy.terms.s1Li2':
        '用户在填写预订表单或提交咨询请求时，请确保提供准确的姓名、电子邮箱与联系电话。',
      'policy.terms.s2Title': '2. 票价与优惠码说明',
      'policy.terms.s2Li1':
        '每条线路所列价格均为 1 位成人的参考票价，儿童票价按成人票价的 70% 计算。',
      'policy.terms.s2Li2':
        '在导航栏切换语言（VI、EN、ZH）时，页面价格将自动换算为越南盾（VNĐ）、美元（USD）或人民币（CNY）。',
      'policy.terms.s2Li3':
        '每笔预订仅限使用 1 张处于有效期内的专属优惠码。',
      'policy.terms.s3Title': '3. 改期与退订规定',
      'policy.terms.s3Li1':
        '出发日期变更条件、退订手续费及提前通知时限均依各线路的具体日程、交通方式与下榻酒店分别制定。',
      'policy.terms.s3Li2':
        '预订前请务必仔细阅读对应线路详情页中的<strong>注意事项</strong>栏目。',
      'policy.terms.s3Li3':
        '如需更改出行日期或取消行程，请通过<a href="contact.html" class="policy-link">联系我们</a>页面提交申请，或致电礼宾专线 1900 6886，我们将依据所选线路规定为您提供协助。',
      'policy.terms.s4Title': '4. 网站声明',
      'policy.terms.s4Li1':
        '本网站为网页设计课程作品，页面所示价格、优惠码及结算流程仅用于界面演示体验，不产生任何真实交易与扣款。',
      'policy.privacy.title': '隐私政策',
      'policy.privacy.intro':
        '本政策旨在清晰说明您在浏览本网站期间所录入的信息内容及其在浏览器本地的存储方式。',
      'policy.privacy.s1Title': '1. 用户录入的数据',
      'policy.privacy.s1Li1':
        '您在登录、注册、联系我们及结算页面填写的个人信息（姓名、电子邮箱、联系电话及备注信息）。',
      'policy.privacy.s1Li2':
        '浏览过程中的个性化选择，包括当前使用的界面语言、心愿单收藏线路及购物车中的行程。',
      'policy.privacy.s2Title': '2. 数据存储方式',
      'policy.privacy.s2Li1':
        '行程购物车、心愿单收藏及语言偏好均通过 <code>localStorage</code> 直接保存在您的本地浏览器中。',
      'policy.privacy.s2Li2':
        '登录后的账户名称通过 <code>sessionStorage</code> 临时保存，退出登录或关闭浏览器后将自动清除。',
      'policy.privacy.s2Li3':
        '本网站不会将任何数据发送至外部服务器，亦不会向第三方共享您的信息。',
      'policy.privacy.s3Title': '3. 协助与反馈',
      'policy.privacy.s3Li1':
        '如您有任何疑问，欢迎通过<a href="contact.html" class="policy-link">联系我们</a>页面留言，或发送邮件至 concierge@azurevietnam.vn。',

      'logout.title': '确认退出登录',
      'logout.message': '您确定要退出当前账号吗？',
      'logout.cancel': '取消',
      'logout.confirm': '退出登录',
      'logout.toastSuccess': '已成功退出登录。',
      'auth.err.accountNotFound': '该账号尚未注册，请先注册账号。',
      'auth.err.wrongPassword': '密码不正确。',
      'vc.ui.loginRequired': '请先登录以收藏优惠码！',
      'vc.ui.removedToast': '已从您的卡包中移除该优惠码。',
      'cart.savedVouchersTitle': '已保存的优惠券',
      'cart.savedVouchersSub': '您从优惠中心收藏的礼遇码，结账时可一键直接应用。',
      'cart.savedVouchersEmpty': '您尚未保存任何优惠券。前往优惠中心领取专属旅程立减礼遇。',
      'cart.savedVouchersExploreBtn': '浏览优惠中心',
      'cart.savedVoucherApply': '应用',
      'cart.savedVoucherApplied': '已应用',
      'cart.savedVoucherRemove': '删除',
      'cart.savedVoucherEmptyCart': '应用优惠码前，请先将至少一条精选线路加入购物车。'
    }
  };

  /* Xử lý chuyển đổi ngôn ngữ */
  function normalizeLang(lang) {
    return SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
  }

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return normalizeLang(saved);
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  let currentLang = getSavedLanguage();

  function translateKey(key, fallback) {
    const dict = translations[currentLang] || translations[DEFAULT_LANG];
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) {
      return dict[key];
    }
    if (
      translations[DEFAULT_LANG] &&
      Object.prototype.hasOwnProperty.call(translations[DEFAULT_LANG], key)
    ) {
      return translations[DEFAULT_LANG][key];
    }
    return fallback !== undefined ? fallback : key;
  }

  function syncLanguageUI(lang) {
    const meta = LANG_META[lang] || LANG_META[DEFAULT_LANG];

    document.querySelectorAll('[data-lang-current-code]').forEach((el) => {
      el.textContent = meta.code;
    });

    document.querySelectorAll('.lang-option[data-lang]').forEach((btn) => {
      const isMatch = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function applyTranslations(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      const value = translateKey(key, el.textContent);
      el.textContent = value;
    });

    root.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (!key) return;
      const value = translateKey(key, el.innerHTML);
      el.innerHTML = value;
    });

    root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (!key) return;
      el.setAttribute('placeholder', translateKey(key, el.getAttribute('placeholder') || ''));
    });

    root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (!key) return;
      el.setAttribute('aria-label', translateKey(key, el.getAttribute('aria-label') || ''));
    });

    root.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (!key) return;
      el.setAttribute('title', translateKey(key, el.getAttribute('title') || ''));
    });

    document.documentElement.setAttribute('lang', currentLang);
    syncLanguageUI(currentLang);
    if (root === document) {
      window.__azureI18nReady = true;
      document.dispatchEvent(new CustomEvent('azure:i18n-ready', { detail: { lang: currentLang } }));
    }
  }

  /* Các hàm gọi toàn trang */

  window.getCurrentLanguage = function () {
    return currentLang;
  };

  window.t = function (key, fallback) {
    return translateKey(key, fallback);
  };

  window.setLanguage = function (lang) {
    const nextLang = normalizeLang(lang);
    const hasChanged = nextLang !== currentLang;
    currentLang = nextLang;

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (e) {
    }

    applyTranslations(document);

    if (hasChanged) {
      window.dispatchEvent(
        new CustomEvent('languageChanged', {
          detail: { lang: currentLang }
        })
      );
    }
  };

  window.registerTranslations = function (pageDict) {
    if (!pageDict || typeof pageDict !== 'object') return;

    SUPPORTED_LANGS.forEach((langCode) => {
      if (pageDict[langCode] && typeof pageDict[langCode] === 'object') {
        Object.assign(translations[langCode], pageDict[langCode]);
      }
    });

    if (document.readyState !== 'loading') {
      applyTranslations(document);
    }
  };

  window.applyTranslations = applyTranslations;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyTranslations(document));
  } else {
    applyTranslations(document);
  }
})();

/* Quy đổi giá tiền theo ngôn ngữ */
(function () {
  function getCurrentLang() {
    const uiCode = document.querySelector('[data-lang-current-code]')?.textContent?.trim().toLowerCase();
    if (uiCode === 'en' || uiCode === 'zh' || uiCode === 'vi') return uiCode;
    return (document.documentElement.lang || 'vi').toLowerCase();
  }

  function formatGlobalPrice(amountVnd) {
    const lang = getCurrentLang();
    if (lang === 'en') {
      return '$' + Math.round(amountVnd / 26000).toLocaleString('en-US') + ' USD';
    }
    if (lang === 'zh') {
      return '¥' + Math.round(amountVnd / 3900).toLocaleString('zh-CN') + ' CNY';
    }
    return Math.round(amountVnd).toLocaleString('vi-VN') + 'đ';
  }

  function parseVndFromElement(el) {
    if (!el) return 0;
    const cached = parseInt(el.dataset.priceOld || el.dataset.price || '0', 10);
    if (!Number.isNaN(cached) && cached > 0) return cached;

    const text = (el.textContent || '').trim();
    if (!text || /\$|USD|¥|CNY/i.test(text)) return 0;

    const digits = text.replace(/[^\d]/g, '');
    const parsed = parseInt(digits, 10);
    if (!Number.isNaN(parsed) && parsed > 0) {
      el.dataset.priceOld = String(parsed);
      return parsed;
    }
    return 0;
  }

  function formatBookingTotal(unitVnd, adults, children) {
    const lang = getCurrentLang();
    const a = Math.max(1, Number(adults) || 1);
    const c = Math.max(0, Number(children) || 0);
    if (lang === 'en') {
      const unitUsd = Math.round(unitVnd / 26000);
      const childUsd = Math.round(unitUsd * 0.7);
      return '$' + (a * unitUsd + c * childUsd).toLocaleString('en-US') + ' USD';
    }
    if (lang === 'zh') {
      const unitCny = Math.round(unitVnd / 3900);
      const childCny = Math.round(unitCny * 0.7);
      return '¥' + (a * unitCny + c * childCny).toLocaleString('zh-CN') + ' CNY';
    }
    const totalVnd = a * Math.round(unitVnd) + c * Math.round(unitVnd * 0.7);
    return totalVnd.toLocaleString('vi-VN') + 'đ';
  }

  function syncGlobalPrices() {
    document.querySelectorAll('.tour-card[data-price]').forEach((card) => {
      const priceEl = card.querySelector('.tour-price-current');
      const vnd = parseInt(card.dataset.price || '0', 10);
      if (priceEl && !Number.isNaN(vnd) && vnd > 0) {
        priceEl.textContent = formatGlobalPrice(vnd);
      }

      const oldEl = card.querySelector('.tour-price-old');
      if (oldEl) {
        const oldVnd = parseVndFromElement(oldEl) || parseInt(card.dataset.priceOld || '0', 10);
        if (!Number.isNaN(oldVnd) && oldVnd > 0) {
          oldEl.dataset.priceOld = String(oldVnd);
          oldEl.textContent = formatGlobalPrice(oldVnd);
        }
      }
    });

    document.querySelectorAll('.tour-price-old').forEach((oldEl) => {
      if (oldEl.closest('.tour-card[data-price]')) return;
      const oldVnd = parseVndFromElement(oldEl);
      if (!Number.isNaN(oldVnd) && oldVnd > 0) {
        oldEl.textContent = formatGlobalPrice(oldVnd);
      }
    });

    document.querySelectorAll('.td-price-old, #tour-unit-price[data-price]').forEach((el) => {
      const vnd = parseVndFromElement(el);
      if (!Number.isNaN(vnd) && vnd > 0) {
        el.textContent = formatGlobalPrice(vnd);
      }
    });

    const unitEl = document.getElementById('tour-unit-price');
    const totalEl = document.getElementById('booking-total-price');
    if (unitEl && totalEl) {
      const unit = parseInt(unitEl.dataset.price || '0', 10);
      const adults = parseInt(document.getElementById('adult-count')?.textContent || '2', 10);
      const children = parseInt(document.getElementById('child-count')?.textContent || '0', 10);
      if (!Number.isNaN(unit) && unit > 0) {
        totalEl.textContent = formatBookingTotal(unit, adults, children);
      }
    }
  }

  window.formatGlobalPrice = formatGlobalPrice;
  window.formatBookingTotal = formatBookingTotal;
  window.syncGlobalPrices = syncGlobalPrices;

  document.addEventListener('DOMContentLoaded', () => {
    syncGlobalPrices();
    setTimeout(syncGlobalPrices, 100);
  });
  window.addEventListener('load', syncGlobalPrices);
  window.addEventListener('languageChanged', syncGlobalPrices);

  document.addEventListener('click', (e) => {
    if (e.target.closest('.lang-option')) {
      setTimeout(syncGlobalPrices, 50);
    }
  });
})();
