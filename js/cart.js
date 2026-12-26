(function () {
  'use strict';

  const STORAGE_CART = 'azure_vietnam_cart';
  const STORAGE_VOUCHER = 'azure_vietnam_voucher';
  const STORAGE_WISHLIST = 'azure_vietnam_wishlist';
  const STORAGE_SAVED_VOUCHERS = 'azure_vietnam_saved_vouchers';
  const STORAGE_LAST_ORDER = 'azure_vietnam_last_order';
  const STORAGE_TOUR_CATALOG = 'azure_tour_catalog_cache';

  /* Từ điển trang giỏ hàng */
  if (typeof window.registerTranslations === 'function') {
    window.registerTranslations({
      vi: {
        'cart.pageTitle': 'Giỏ Hành Trình — AZURE VIETNAM',
        'cart.eyebrow': 'AZURE CONCIERGE CHECKOUT',
        'cart.pageHeading': 'Giỏ Hành Trình Của Bạn',
        'cart.step1': 'Giỏ tour của bạn',
        'cart.step2': 'Thông tin & Thanh toán',
        'cart.step3': 'Vé điện tử xác nhận',
        'cart.emptyTitle': 'Giỏ hành trình của bạn đang trống',
        'cart.emptyDesc': 'Hãy chọn những hành trình di sản yêu thích dọc theo ba miền Việt Nam để bắt đầu lên kế hoạch.',
        'cart.exploreBtn': 'Khám phá các hành trình',
        'cart.selectedTours': 'Hành trình đã chọn',
        'cart.clearAll': 'Xóa tất cả',
        'cart.continueExplore': 'Tiếp tục khám phá tour',
        'cart.departureDate': 'Ngày khởi hành',
        'cart.chooseDateHint': 'Vui lòng chọn ngày khởi hành',
        'cart.adults': 'Người lớn',
        'cart.children': 'Trẻ em (70%)',
        'cart.unitPrice': 'Đơn giá',
        'cart.summaryTitle': 'Tóm tắt đơn hàng',
        'cart.orderReviewTitle': 'Đơn hàng của bạn',
        'cart.voucherLabel': 'Mã ưu đãi (Voucher)',
        'cart.voucherPlaceholder': 'Nhập mã (VD: WELCOME500, NOEL2026)',
        'cart.applyBtn': 'Áp dụng',
        'cart.useNowBtn': 'Dùng ngay',
        'cart.viewVouchers': 'Xem mã ưu đãi khả dụng',
        'cart.subtotal': 'Tạm tính',
        'cart.discount': 'Ưu đãi Voucher',
        'cart.taxFee': 'Thuế & Phí dịch vụ',
        'cart.included': 'Đã bao gồm',
        'cart.totalPayable': 'Tổng thanh toán',
        'cart.proceedCheckout': 'Tiến hành thanh toán',
        'cart.trust1': 'Miễn phí hủy linh hoạt trước 7 ngày',
        'cart.trust2': 'Xác nhận vé điện tử tức thì',
        'cart.trust3': 'Concierge hỗ trợ riêng 24/7',
        'cart.customerInfoTitle': 'Thông tin người đặt tour',
        'cart.fullNameLabel': 'Họ và tên *',
        'cart.fullNamePlaceholder': 'Nguyễn Văn A',
        'cart.emailLabel': 'Email nhận vé điện tử *',
        'cart.phoneLabel': 'Số điện thoại *',
        'cart.notesLabel': 'Yêu cầu đặc biệt (tùy chọn)',
        'cart.notesPlaceholder': 'Ăn chay, đón sân bay, phòng gần nhau...',
        'cart.paymentMethodTitle': 'Phương thức thanh toán',
        'cart.demoBadge': 'Thanh toán an toàn & xác nhận vé điện tử tức thì',
        'cart.payVietQR': 'Chuyển khoản VietQR',
        'cart.payCard': 'Thẻ Visa / Mastercard',
        'cart.payWallet': 'Ví MoMo / ZaloPay',
        'cart.qrScanHint': 'Quét mã VietQR để thanh toán',
        'cart.bankNameLabel': 'Ngân hàng',
        'cart.bankAccLabel': 'Số tài khoản',
        'cart.bankOwnerLabel': 'Chủ tài khoản',
        'cart.bankMemoLabel': 'Nội dung chuyển khoản',
        'cart.copyBtn': 'Sao chép',
        'cart.cardNumLabel': 'Số thẻ',
        'cart.cardHolderLabel': 'Tên in trên thẻ',
        'cart.cardExpLabel': 'Ngày hết hạn (MM/YY)',
        'cart.walletScanHint': 'Quét bằng ứng dụng ví',
        'cart.walletStep1': '1. Mở ứng dụng MoMo hoặc ZaloPay trên điện thoại.',
        'cart.walletStep2': '2. Chọn tính năng Quét Mã và hướng camera vào mã QR thanh toán.',
        'cart.walletStep3': '3. Bấm “Xác nhận thanh toán” bên dưới để hoàn tất đặt hành trình.',
        'cart.backToCart': 'Quay lại giỏ hàng',
        'cart.confirmPayBtn': 'Xác nhận thanh toán',
        'cart.verifyingPayment': 'Đang xác thực giao dịch an toàn...',
        'cart.eticketSuccessTitle': 'Đặt Hành Trình Thành Công!',
        'cart.eticketSuccessSub': 'Cảm ơn quý khách đã tin chọn Azure Vietnam. Thông tin vé điện tử đã sẵn sàng.',
        'cart.eticketStatus': 'Đã xác nhận',
        'cart.bookingCodeLabel': 'Mã đặt chỗ',
        'cart.bookingDateLabel': 'Thời gian đặt',
        'cart.payMethodLabel': 'Phương thức',
        'cart.bookedToursTitle': 'Danh sách hành trình',
        'cart.totalPaidLabel': 'Tổng tiền đã thanh toán',
        'cart.checkinQrLabel': 'Mã QR Check-in điện tử',
        'cart.printTicketBtn': 'In / Lưu PDF vé',
        'cart.backHomeBtn': 'Về trang chủ',
        'cart.toastAdded': 'Đã thêm hành trình vào giỏ!',
        'cart.toastCleared': 'Đã xóa toàn bộ hành trình trong giỏ.',
        'cart.toastCopied': 'Đã sao chép vào bộ nhớ tạm!',
        'cart.toastVoucherApplied': 'Áp dụng mã ưu đãi thành công!',
        'cart.toastVoucherRemoved': 'Đã gỡ mã giảm giá.',
        'cart.toastVoucherInvalidDrop': 'Mã ưu đãi đã tự động gỡ vì giỏ hàng không còn đủ điều kiện.',
        'cart.errMissingDate': 'Vui lòng chọn ngày khởi hành hợp lệ cho tất cả các tour trước khi thanh toán.',
        'cart.errVoucherInvalid': 'Mã ưu đãi không hợp lệ hoặc đã hết hạn.',
        'cart.errVoucherMin': 'Đơn hàng cần tối thiểu {min} để áp dụng mã này.',
        'cart.errVoucherAdults': 'Mã này chỉ áp dụng cho nhóm từ {n} khách người lớn trở lên.',
        'cart.errVoucherRegion': 'Mã này chỉ áp dụng khi giỏ hàng có tuyến tour {region}.',
        'cart.region.bac': 'Miền Bắc',
        'cart.region.trung': 'Miền Trung',
        'cart.region.nam': 'Miền Nam',
        'cart.perkSouthVip': 'FREE Đưa đón VIP & Nâng hạng phòng',
        'cart.errName': 'Vui lòng nhập họ và tên (tối thiểu 2 ký tự).',
        'cart.errEmail': 'Vui lòng nhập địa chỉ email hợp lệ.',
        'cart.errPhone': 'Vui lòng nhập số điện thoại hợp lệ (9–11 chữ số).',
        'cart.errCardNum': 'Vui lòng nhập đủ 16 chữ số thẻ.',
        'cart.errCardHolder': 'Vui lòng nhập tên in trên thẻ.',
        'cart.errCardExp': 'Định dạng ngày hết hạn là MM/YY.',
        'cart.errCardCvv': 'Mã CVV gồm 3 chữ số.',
        'cart.confirmClear': 'Bạn có chắc muốn xóa toàn bộ tour trong giỏ?',
        'cart.wishlistTitle': 'Hành trình yêu thích',
        'cart.wishlistSub': 'Các tuyến tour bạn đã thả tim lưu lại để dễ dàng so sánh và đặt chỗ bất cứ lúc nào.',
        'cart.wishlistEmpty': 'Bạn chưa lưu hành trình yêu thích nào. Hãy bấm biểu tượng trái tim trên các tuyến tour để lưu lại tại đây.',
        'cart.wishlistExploreBtn': 'Khám phá hành trình',
        'cart.wishlistAddToCart': 'Thêm vào giỏ',
        'cart.wishlistRemove': 'Bỏ yêu thích',
        'toast.wishlistLoginRequired': 'Vui lòng đăng nhập để lưu hành trình vào danh sách yêu thích!'
      },
      en: {
        'cart.pageTitle': 'Your Journey Cart — AZURE VIETNAM',
        'cart.eyebrow': 'AZURE CONCIERGE CHECKOUT',
        'cart.pageHeading': 'Your Journey Cart',
        'cart.step1': 'Journey Cart',
        'cart.step2': 'Details & Payment',
        'cart.step3': 'E-Ticket Confirmation',
        'cart.emptyTitle': 'Your journey cart is currently empty',
        'cart.emptyDesc': 'Explore our curated heritage itineraries across Vietnam to begin planning your journey.',
        'cart.exploreBtn': 'Explore Journeys',
        'cart.selectedTours': 'Selected Journeys',
        'cart.clearAll': 'Clear all',
        'cart.continueExplore': 'Continue exploring tours',
        'cart.departureDate': 'Departure Date',
        'cart.chooseDateHint': 'Please select a departure date',
        'cart.adults': 'Adults',
        'cart.children': 'Children (70%)',
        'cart.unitPrice': 'Unit price',
        'cart.summaryTitle': 'Order Summary',
        'cart.orderReviewTitle': 'Your Booking',
        'cart.voucherLabel': 'Promo Code (Voucher)',
        'cart.voucherPlaceholder': 'Enter code (e.g. WELCOME500, NOEL2026)',
        'cart.applyBtn': 'Apply',
        'cart.useNowBtn': 'Use now',
        'cart.viewVouchers': 'View available vouchers',
        'cart.subtotal': 'Subtotal',
        'cart.discount': 'Voucher Privilege',
        'cart.taxFee': 'Taxes & Service Fees',
        'cart.included': 'Included',
        'cart.totalPayable': 'Total Payable',
        'cart.proceedCheckout': 'Proceed to Checkout',
        'cart.trust1': 'Free flexible cancellation up to 7 days prior',
        'cart.trust2': 'Instant E-Ticket confirmation',
        'cart.trust3': '24/7 private travel concierge',
        'cart.customerInfoTitle': 'Traveler Information',
        'cart.fullNameLabel': 'Full Name *',
        'cart.fullNamePlaceholder': 'John Doe',
        'cart.emailLabel': 'Email for E-Ticket *',
        'cart.phoneLabel': 'Phone Number *',
        'cart.notesLabel': 'Special Requests (optional)',
        'cart.notesPlaceholder': 'Vegetarian meals, airport pickup, adjoining rooms...',
        'cart.paymentMethodTitle': 'Payment Method',
        'cart.demoBadge': 'Secure checkout & instant E-Ticket confirmation',
        'cart.payVietQR': 'VietQR Transfer',
        'cart.payCard': 'Visa / Mastercard',
        'cart.payWallet': 'MoMo / ZaloPay',
        'cart.qrScanHint': 'Scan VietQR code to pay',
        'cart.bankNameLabel': 'Bank',
        'cart.bankAccLabel': 'Account Number',
        'cart.bankOwnerLabel': 'Account Holder',
        'cart.bankMemoLabel': 'Transfer Memo',
        'cart.copyBtn': 'Copy',
        'cart.cardNumLabel': 'Card Number',
        'cart.cardHolderLabel': 'Cardholder Name',
        'cart.cardExpLabel': 'Expiry Date (MM/YY)',
        'cart.walletScanHint': 'Scan with wallet app',
        'cart.walletStep1': '1. Open MoMo or ZaloPay on your smartphone.',
        'cart.walletStep2': '2. Tap Scan QR and point your camera at the payment QR code.',
        'cart.walletStep3': '3. Click “Confirm Payment” below to complete your booking.',
        'cart.backToCart': 'Back to Cart',
        'cart.confirmPayBtn': 'Confirm Payment',
        'cart.verifyingPayment': 'Verifying secure payment...',
        'cart.eticketSuccessTitle': 'Booking Confirmed!',
        'cart.eticketSuccessSub': 'Thank you for choosing Azure Vietnam. Your digital E-Ticket is ready.',
        'cart.eticketStatus': 'Confirmed',
        'cart.bookingCodeLabel': 'Booking Reference',
        'cart.bookingDateLabel': 'Booked On',
        'cart.payMethodLabel': 'Payment Method',
        'cart.bookedToursTitle': 'Booked Itineraries',
        'cart.totalPaidLabel': 'Total Paid',
        'cart.checkinQrLabel': 'Digital Check-in QR',
        'cart.printTicketBtn': 'Print / Save PDF',
        'cart.backHomeBtn': 'Back to Home',
        'cart.toastAdded': 'Tour added to your cart!',
        'cart.toastCleared': 'All tours removed from your cart.',
        'cart.toastCopied': 'Copied to clipboard!',
        'cart.toastVoucherApplied': 'Voucher applied successfully!',
        'cart.toastVoucherRemoved': 'Voucher removed.',
        'cart.toastVoucherInvalidDrop': 'Voucher removed as your cart no longer meets its requirements.',
        'cart.errMissingDate': 'Please choose a valid departure date for all tours before checkout.',
        'cart.errVoucherInvalid': 'Invalid or expired voucher code.',
        'cart.errVoucherMin': 'Minimum order of {min} required for this voucher.',
        'cart.errVoucherAdults': 'This voucher requires at least {n} adult tickets.',
        'cart.errVoucherRegion': 'This voucher applies only to {region} itineraries.',
        'cart.region.bac': 'Northern Vietnam',
        'cart.region.trung': 'Central Vietnam',
        'cart.region.nam': 'Southern Vietnam',
        'cart.perkSouthVip': 'FREE VIP Transfer & Ocean Upgrade',
        'cart.errName': 'Please enter your full name (at least 2 characters).',
        'cart.errEmail': 'Please enter a valid email address.',
        'cart.errPhone': 'Please enter a valid phone number (9–11 digits).',
        'cart.errCardNum': 'Please enter a valid 16-digit card number.',
        'cart.errCardHolder': 'Please enter the cardholder name.',
        'cart.errCardExp': 'Use MM/YY format for expiry date.',
        'cart.errCardCvv': 'CVV must be 3 digits.',
        'cart.confirmClear': 'Remove all tours from your cart?',
        'cart.wishlistTitle': 'Saved Wishlist Journeys',
        'cart.wishlistSub': 'Itineraries you have favorited to compare and book whenever you are ready.',
        'cart.wishlistEmpty': 'You have not saved any favorite tours yet. Tap the heart icon on any tour to save it here.',
        'cart.wishlistExploreBtn': 'Explore Journeys',
        'cart.wishlistAddToCart': 'Add to Cart',
        'cart.wishlistRemove': 'Remove',
        'toast.wishlistLoginRequired': 'Please sign in to save tours to your wishlist!'
      },
      zh: {
        'cart.pageTitle': '我的行程单 — AZURE VIETNAM',
        'cart.eyebrow': 'AZURE 礼宾结账中心',
        'cart.pageHeading': '您的精选行程单',
        'cart.step1': '行程购物车',
        'cart.step2': '宾客信息与支付',
        'cart.step3': '电子确认票',
        'cart.emptyTitle': '您的行程单目前为空',
        'cart.emptyDesc': '探索越南北中南三境臻选线路，开启您的专属旅程规划。',
        'cart.exploreBtn': '探索精选线路',
        'cart.selectedTours': '已选线路',
        'cart.clearAll': '清空全部',
        'cart.continueExplore': '继续探索线路',
        'cart.departureDate': '出发日期',
        'cart.chooseDateHint': '请选择出发日期',
        'cart.adults': '成人',
        'cart.children': '儿童 (70%)',
        'cart.unitPrice': '单价',
        'cart.summaryTitle': '订单摘要',
        'cart.orderReviewTitle': '您的订单',
        'cart.voucherLabel': '优惠码 (Voucher)',
        'cart.voucherPlaceholder': '输入优惠码 (如: WELCOME500, NOEL2026)',
        'cart.applyBtn': '使用',
        'cart.useNowBtn': '立即使用',
        'cart.viewVouchers': '查看可用优惠券',
        'cart.subtotal': '小计',
        'cart.discount': '优惠券礼遇',
        'cart.taxFee': '税费与服务费',
        'cart.included': '已包含',
        'cart.totalPayable': '应付总额',
        'cart.proceedCheckout': '前往结账',
        'cart.trust1': '出发前7天免费灵活取消',
        'cart.trust2': '即时签发电子确认票',
        'cart.trust3': '24/7 私人旅行礼宾服务',
        'cart.customerInfoTitle': '预订人信息',
        'cart.fullNameLabel': '姓名 *',
        'cart.fullNamePlaceholder': '张伟',
        'cart.emailLabel': '接收电子票邮箱 *',
        'cart.phoneLabel': '联系电话 *',
        'cart.notesLabel': '特别需求（选填）',
        'cart.notesPlaceholder': '素食、接机服务、相邻房间等...',
        'cart.paymentMethodTitle': '支付方式',
        'cart.demoBadge': '安全加密支付 • 即时签发电子确认票',
        'cart.payVietQR': 'VietQR 银行转账',
        'cart.payCard': 'Visa / Mastercard 银行卡',
        'cart.payWallet': 'MoMo / ZaloPay 钱包',
        'cart.qrScanHint': '扫描 VietQR 码完成支付',
        'cart.bankNameLabel': '开户银行',
        'cart.bankAccLabel': '银行账号',
        'cart.bankOwnerLabel': '账户名称',
        'cart.bankMemoLabel': '转账附言',
        'cart.copyBtn': '复制',
        'cart.cardNumLabel': '银行卡号',
        'cart.cardHolderLabel': '持卡人姓名',
        'cart.cardExpLabel': '有效期 (MM/YY)',
        'cart.walletScanHint': '使用电子钱包扫码',
        'cart.walletStep1': '1. 打开手机上的 MoMo 或 ZaloPay 应用。',
        'cart.walletStep2': '2. 点击扫一扫并对准付款二维码。',
        'cart.walletStep3': '3. 点击下方“确认支付”完成行程预订。',
        'cart.backToCart': '返回行程单',
        'cart.confirmPayBtn': '确认支付',
        'cart.verifyingPayment': '正在安全验证交易...',
        'cart.eticketSuccessTitle': '行程预订成功！',
        'cart.eticketSuccessSub': '感谢您选择 Azure Vietnam，您的电子确认票已生成。',
        'cart.eticketStatus': '已确认',
        'cart.bookingCodeLabel': '预订编号',
        'cart.bookingDateLabel': '预订时间',
        'cart.payMethodLabel': '支付方式',
        'cart.bookedToursTitle': '已预订行程',
        'cart.totalPaidLabel': '实付总额',
        'cart.checkinQrLabel': '电子签到二维码',
        'cart.printTicketBtn': '打印 / 保存 PDF',
        'cart.backHomeBtn': '返回首页',
        'cart.toastAdded': '已将行程加入购物车！',
        'cart.toastCleared': '已清空行程单中的所有线路。',
        'cart.toastCopied': '已复制到剪贴板！',
        'cart.toastVoucherApplied': '优惠码使用成功！',
        'cart.toastVoucherRemoved': '已移除优惠码。',
        'cart.toastVoucherInvalidDrop': '因当前订单不再满足使用条件，优惠码已自动移除。',
        'cart.errMissingDate': '结账前请为所有线路选择有效的出发日期。',
        'cart.errVoucherInvalid': '优惠码无效或已过期。',
        'cart.errVoucherMin': '订单满 {min} 方可使用此优惠码。',
        'cart.errVoucherAdults': '此优惠码需预订至少 {n} 位成人票。',
        'cart.errVoucherRegion': '此优惠码仅适用于包含{region}线路的订单。',
        'cart.region.bac': '越南北部',
        'cart.region.trung': '越南中部',
        'cart.region.nam': '越南南部',
        'cart.perkSouthVip': '免费VIP专车接送与海景房升级',
        'cart.errName': '请输入您的姓名（至少2个字符）。',
        'cart.errEmail': '请输入有效的电子邮箱。',
        'cart.errPhone': '请输入有效的联系电话（9–11位数字）。',
        'cart.errCardNum': '请输入16位银行卡号。',
        'cart.errCardHolder': '请输入持卡人姓名。',
        'cart.errCardExp': '请按 MM/YY 格式输入有效期。',
        'cart.errCardCvv': 'CVV 为3位数字。',
        'cart.confirmClear': '确定要清空行程单中的所有线路吗？',
        'cart.wishlistTitle': '我的心愿单行程',
        'cart.wishlistSub': '您收藏的越南精选线路，方便随时对比并一键加入行程单。',
        'cart.wishlistEmpty': '您尚未收藏任何心仪行程。点击任意线路卡片上的爱心图标即可保存至此。',
        'cart.wishlistExploreBtn': '探索精选行程',
        'cart.wishlistAddToCart': '加入行程单',
        'cart.wishlistRemove': '取消收藏',
        'toast.wishlistLoginRequired': '请先登录以收藏精选行程！'
      }
    });
  }

  const PAGE_I18N = { vi: {}, en: {}, zh: {} };

  if (typeof window.registerTranslations === 'function') {
    const origRegister = window.registerTranslations;
    window.registerTranslations = function (dict) {
      if (dict && typeof dict === 'object') {
        ['vi', 'en', 'zh'].forEach((lang) => {
          if (dict[lang]) Object.assign(PAGE_I18N[lang], dict[lang]);
        });
      }
      return origRegister.apply(this, arguments);
    };
  }

  /* Dữ liệu 15 tour */
  const TOUR_CATALOG_DEFAULT = {
    'tour-01': {
      region: 'bac',
      image: 'assets/images/mien-bac/p2.avif',
      url: 'tours/tour-01.html',
      oldPriceVnd: 7800000,
      title: {
        vi: 'Vịnh Hạ Long — Nghỉ Dưỡng Resort 5 Sao & Sun World Hạ Long',
        en: 'Ha Long Bay — 5-Star Resort Stay & Sun World Ha Long',
        zh: '下龙湾 — 五星海滨度假村与太阳世界乐园'
      },
      location: { vi: 'Quảng Ninh • Miền Bắc', en: 'Quang Ninh • North', zh: '广宁 • 越南北部' },
      duration: { vi: '3 Ngày 2 Đêm', en: '3 Days 2 Nights', zh: '3天2晚' }
    },
    'tour-02': {
      region: 'bac',
      image: 'assets/images/mien-bac/p3.avif',
      url: 'tours/tour-02.html',
      oldPriceVnd: 6200000,
      title: {
        vi: 'Sapa — Săn Mây Đỉnh Fansipan & Bản Làng Tây Bắc',
        en: 'Sapa — Fansipan Cloud Hunting & Highland Villages',
        zh: '沙巴 — 番西邦峰追云与西北高原村落'
      },
      location: { vi: 'Lào Cai • Miền Bắc', en: 'Lao Cai • North', zh: '老街 • 越南北部' },
      duration: { vi: '3 Ngày 2 Đêm', en: '3 Days 2 Nights', zh: '3天2晚' }
    },
    'tour-03': {
      region: 'bac',
      image: 'assets/images/mien-bac/p4.avif',
      url: 'tours/tour-03.html',
      oldPriceVnd: 4500000,
      title: {
        vi: 'Ninh Bình — Di Sản Tràng An, Cố Đô Hoa Lư & Hang Múa',
        en: 'Ninh Binh — Trang An Heritage, Hoa Lu & Hang Mua Peak',
        zh: '宁平 — 长安遗产、华闾古都与舞洞全景'
      },
      location: { vi: 'Ninh Bình • Miền Bắc', en: 'Ninh Binh • North', zh: '宁平 • 越南北部' },
      duration: { vi: '2 Ngày 1 Đêm', en: '2 Days 1 Night', zh: '2天1晚' }
    },
    'tour-04': {
      region: 'bac',
      image: 'assets/images/mien-bac/p5.avif',
      url: 'tours/tour-04.html',
      oldPriceVnd: 8690000,
      title: {
        vi: 'Hà Giang — Cao Nguyên Đá Đồng Văn, Đèo Mã Pí Lèng & Sông Nho Quế',
        en: 'Ha Giang — Dong Van Karst Plateau, Ma Pi Leng & Nho Que River',
        zh: '河江 — 同文岩石高原、马皮岭与儒桂江'
      },
      location: { vi: 'Hà Giang • Miền Bắc', en: 'Ha Giang • North', zh: '河江 • 越南北部' },
      duration: { vi: '4 Ngày 3 Đêm', en: '4 Days 3 Nights', zh: '4天3晚' }
    },
    'tour-05': {
      region: 'bac',
      image: 'assets/images/mien-bac/p6.avif',
      url: 'tours/tour-05.html',
      oldPriceVnd: 24500000,
      title: {
        vi: 'Đại Hành Trình Miền Bắc — Hà Nội, Ninh Bình & Vịnh Hạ Long',
        en: 'Grand Northern Odyssey — Hanoi, Ninh Binh & Ha Long Bay',
        zh: '北越全景大环线 — 河内、宁平与下龙湾'
      },
      location: { vi: 'Hà Nội • Ninh Bình • Hạ Long', en: 'Hanoi • Ninh Binh • Ha Long', zh: '河内 • 宁平 • 下龙湾' },
      duration: { vi: '7 Ngày 6 Đêm', en: '7 Days 6 Nights', zh: '7天6晚' }
    },
    'tour-06': {
      region: 'trung',
      image: 'assets/images/mien-trung/p1.avif',
      url: 'tours/tour-06.html',
      oldPriceVnd: 9200000,
      title: {
        vi: 'Đà Nẵng — Hội An & Cầu Vàng Bà Nà Hills',
        en: 'Da Nang — Hoi An Ancient Town & Ba Na Golden Bridge',
        zh: '岘港 — 会安灯笼古镇与巴拿山佛手金桥'
      },
      location: { vi: 'Đà Nẵng • Miền Trung', en: 'Da Nang • Central', zh: '岘港 • 越南中部' },
      duration: { vi: '4 Ngày 3 Đêm', en: '4 Days 3 Nights', zh: '4天3晚' }
    },
    'tour-07': {
      region: 'trung',
      image: 'assets/images/mien-trung/p2.avif',
      url: 'tours/tour-07.html',
      oldPriceVnd: 10490000,
      title: {
        vi: 'Huế — Kinh Thành Cổ Kính & Nhã Nhạc Sông Hương',
        en: 'Hue — Imperial Citadel & Perfume River Royal Music',
        zh: '顺化 — 皇城古韵与香江宫廷雅乐之夜'
      },
      location: { vi: 'Thừa Thiên Huế • Miền Trung', en: 'Hue • Central', zh: '顺化 • 越南中部' },
      duration: { vi: '5 Ngày 4 Đêm', en: '5 Days 4 Nights', zh: '5天4晚' }
    },
    'tour-08': {
      region: 'trung',
      image: 'assets/images/mien-trung/p3.png',
      url: 'tours/tour-08.html',
      oldPriceVnd: 6790000,
      title: {
        vi: 'Quy Nhơn — Phú Yên: Kỳ Co Eo Gió & Xứ Hoa Vàng Cỏ Xanh',
        en: 'Quy Nhon — Phu Yen: Ky Co, Eo Gio & Emerald Cliffs',
        zh: '归仁 — 富安：奇科海湾、风腰与玄武岩奇观'
      },
      location: { vi: 'Bình Định • Phú Yên', en: 'Binh Dinh • Phu Yen', zh: '平定 • 富安' },
      duration: { vi: '4 Ngày 3 Đêm', en: '4 Days 3 Nights', zh: '4天3晚' }
    },
    'tour-09': {
      region: 'trung',
      image: 'assets/images/mien-trung/p4.png',
      url: 'tours/tour-09.html',
      oldPriceVnd: 21990000,
      title: {
        vi: 'Nha Trang — Vịnh Biển Thiên Đường, Hòn Mun & Cao Nguyên Lâm Viên',
        en: 'Nha Trang — Paradise Bay, Hon Mun Reef & Lam Vien Plateau',
        zh: '芽庄 — 天堂海湾、黑岛珊瑚保护区与大叻高原'
      },
      location: { vi: 'Khánh Hòa • Đà Lạt', en: 'Khanh Hoa • Da Lat', zh: '庆和 • 大叻' },
      duration: { vi: '12 Ngày 11 Đêm', en: '12 Days 11 Nights', zh: '12天11晚' }
    },
    'tour-10': {
      region: 'trung',
      image: 'assets/images/mien-trung/p5.png',
      url: 'tours/tour-10.html',
      oldPriceVnd: 12590000,
      title: {
        vi: 'Quảng Bình — Vương Quốc Hang Động Phong Nha, Động Thiên Đường & Sông Chày',
        en: 'Quang Binh — Phong Nha, Paradise Cave & Chay River',
        zh: '广平 — 峰牙溶洞王国、天堂洞与翠绿河滑索'
      },
      location: { vi: 'Quảng Bình • Miền Trung', en: 'Quang Binh • Central', zh: '广平 • 越南中部' },
      duration: { vi: '6 Ngày 5 Đêm', en: '6 Days 5 Nights', zh: '6天5晚' }
    },
    'tour-11': {
      region: 'nam',
      image: 'assets/images/mien-nam/p2.avif',
      url: 'tours/tour-11.html',
      oldPriceVnd: 9600000,
      title: {
        vi: 'Phú Quốc — Thiên Đường Đảo Ngọc & Lặn Ngắm San Hô',
        en: 'Phu Quoc — Pearl Island Retreat & Coral Snorkeling',
        zh: '富国岛 — 珍珠岛海滨度假与珊瑚浮潜之旅'
      },
      location: { vi: 'Kiên Giang • Miền Nam', en: 'Kien Giang • South', zh: '坚江 • 越南南部' },
      duration: { vi: '3 Ngày 2 Đêm', en: '3 Days 2 Nights', zh: '3天2晚' }
    },
    'tour-12': {
      region: 'nam',
      image: 'assets/images/mien-nam/p3.avif',
      url: 'tours/tour-12.html',
      oldPriceVnd: 13900000,
      title: {
        vi: 'Miền Tây — Chợ Nổi Cái Răng & Dấu Ấn Lục Tỉnh',
        en: 'Mekong Delta — Cai Rang Floating Market & River Life',
        zh: '湄公河三角洲 — 丐冷水上市集与南越水乡'
      },
      location: { vi: 'Cần Thơ • Miền Nam', en: 'Can Tho • South', zh: '芹苴 • 越南南部' },
      duration: { vi: '7 Ngày 6 Đêm', en: '7 Days 6 Nights', zh: '7天6晚' }
    },
    'tour-13': {
      region: 'nam',
      image: 'assets/images/mien-nam/p4.avif',
      url: 'tours/tour-13.html',
      oldPriceVnd: 2850000,
      title: {
        vi: 'Sài Gòn — Di Sản Đông Dương, Địa Đạo Củ Chi & Du Thuyền Sông Sài Gòn',
        en: 'Saigon — Indochine Heritage, Cu Chi Tunnels & River Dinner Cruise',
        zh: '西贡 — 印支古建、古芝地道与西贡河夜游晚宴'
      },
      location: { vi: 'TP. Hồ Chí Minh • Miền Nam', en: 'Ho Chi Minh City • South', zh: '胡志明市 • 越南南部' },
      duration: { vi: '2 Ngày 1 Đêm', en: '2 Days 1 Night', zh: '2天1晚' }
    },
    'tour-14': {
      region: 'nam',
      image: 'assets/images/mien-nam/p5.png',
      url: 'tours/tour-14.html',
      oldPriceVnd: 8450000,
      title: {
        vi: 'Côn Đảo — Vùng Đất Huyền Thoại, Bãi Đầm Trầu & Biển Xanh Nguyên Sơ',
        en: 'Con Dao — Legendary Islands, Dam Trau Beach & Pristine Reefs',
        zh: '昆岛 — 传奇海岛、丹周海滩与纯净珊瑚礁'
      },
      location: { vi: 'Bà Rịa – Vũng Tàu • Miền Nam', en: 'Ba Ria – Vung Tau • South', zh: '巴地头顿 • 越南南部' },
      duration: { vi: '3 Ngày 2 Đêm', en: '3 Days 2 Nights', zh: '3天2晚' }
    },
    'tour-15': {
      region: 'nam',
      image: 'assets/images/mien-nam/p6.png',
      url: 'tours/tour-15.html',
      oldPriceVnd: 2590000,
      title: {
        vi: 'Tây Ninh — Săn Mây Đỉnh Núi Bà Đen & Tòa Thánh Cao Đài',
        en: 'Tay Ninh — Ba Den Mountain Clouds & Cao Dai Holy See',
        zh: '西宁 — 黑婆山云端祈福与高台教圣殿之旅'
      },
      location: { vi: 'Tây Ninh • Miền Nam', en: 'Tay Ninh • South', zh: '西宁 • 越南南部' },
      duration: { vi: '2 Ngày 1 Đêm', en: '2 Days 1 Night', zh: '2天1晚' }
    }
  };

  const TOUR_PRICES_VND = {
    'tour-01': 6890000,
    'tour-02': 5450000,
    'tour-03': 3890000,
    'tour-04': 7690000,
    'tour-05': 21900000,
    'tour-06': 8390000,
    'tour-07': 9290000,
    'tour-08': 5890000,
    'tour-09': 19490000,
    'tour-10': 10990000,
    'tour-11': 8490000,
    'tour-12': 12350000,
    'tour-13': 2390000,
    'tour-14': 7690000,
    'tour-15': 2190000
  };

  const TOUR_SHOWCASE_IMAGES = {
    'tour-01': 'assets/images/mien-bac/p2.avif',
    'tour-02': 'assets/images/mien-bac/p3.avif',
    'tour-03': 'assets/images/mien-bac/p4.avif',
    'tour-04': 'assets/images/mien-bac/p5.avif',
    'tour-05': 'assets/images/mien-bac/p6.avif',
    'tour-06': 'assets/images/mien-trung/p1.avif',
    'tour-07': 'assets/images/mien-trung/p2.avif',
    'tour-08': 'assets/images/mien-trung/p3.png',
    'tour-09': 'assets/images/mien-trung/p4.png',
    'tour-10': 'assets/images/mien-trung/p5.png',
    'tour-11': 'assets/images/mien-nam/p2.avif',
    'tour-12': 'assets/images/mien-nam/p3.avif',
    'tour-13': 'assets/images/mien-nam/p4.avif',
    'tour-14': 'assets/images/mien-nam/p5.png',
    'tour-15': 'assets/images/mien-nam/p6.png'
  };

  function stripHtml(str) {
    return String(str || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  }

  function normalizeTourId(rawId, urlStr) {
    const combined = String(rawId || '') + ' ' + String(urlStr || '');
    const m = combined.match(/tour-(\d+)/i);
    if (m) return 'tour-' + m[1].padStart(2, '0');
    return String(rawId || 'tour-custom').trim().toLowerCase();
  }

  function cleanAssetPath(src) {
    if (!src) return '';
    return String(src).trim().replace(/^(\.\.\/)+/, '');
  }

  function isMultiLangComplete(field) {
    if (!field || typeof field !== 'object') return false;
    return Boolean(field.vi && field.en && field.zh && !(field.vi === field.en && field.en === field.zh));
  }

  function getCatalogCache() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_TOUR_CATALOG) || '{}') || {};
    } catch (e) {
      return {};
    }
  }

  function upsertCatalogEntry(id, entry, isShowcaseCard) {
    if (!id) return;
    const normId = normalizeTourId(id, entry && entry.url);
    const cache = getCatalogCache();
    const prev = cache[normId] || {};
    const next = Object.assign({}, prev);

    if (entry.region) next.region = entry.region;
    if (entry.url) next.url = cleanAssetPath(entry.url);

    if (entry.image) {
      if (isShowcaseCard || !prev.isShowcaseImage) {
        next.image = cleanAssetPath(entry.image);
        if (isShowcaseCard) next.isShowcaseImage = true;
      }
    }

    if (entry.title && (isMultiLangComplete(entry.title) || !isMultiLangComplete(prev.title))) {
      next.title = entry.title;
    }
    if (entry.duration && (isMultiLangComplete(entry.duration) || !isMultiLangComplete(prev.duration))) {
      next.duration = entry.duration;
    }

    cache[normId] = next;
    localStorage.setItem(STORAGE_TOUR_CATALOG, JSON.stringify(cache));
  }

  function getTourMeta(id, urlStr) {
    const normId = normalizeTourId(id, urlStr);
    const cache = getCatalogCache();
    const cached = cache[normId] || {};
    const merged = Object.assign({}, TOUR_CATALOG_DEFAULT[normId] || {}, cached);

    if (TOUR_SHOWCASE_IMAGES[normId]) {
      merged.image = TOUR_SHOWCASE_IMAGES[normId];
    } else if (cached.isShowcaseImage && cached.image) {
      merged.image = cached.image;
    }
    return merged;
  }

  function extractI18nFromEl(el, fallbackText) {
    const clean = stripHtml(fallbackText);
    const key = el && (el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html'));
    if (key && (PAGE_I18N.vi[key] || PAGE_I18N.en[key] || PAGE_I18N.zh[key])) {
      return {
        vi: stripHtml(PAGE_I18N.vi[key] || clean),
        en: stripHtml(PAGE_I18N.en[key] || clean),
        zh: stripHtml(PAGE_I18N.zh[key] || clean)
      };
    }
    return null;
  }

  function harvestShowcaseCards() {
    const page = document.body.dataset.page || '';
    if (page === 'tour-detail' || page === 'cart') return;

    const cards = document.querySelectorAll('.tour-card[data-tour-id]');
    if (!cards.length) return;

    cards.forEach((card) => {
      const titleEl = card.querySelector('.tour-card-title a');
      const imgEl = card.querySelector('.tour-card-img');
      const durEl = card.querySelector('.tour-badge-duration span');
      const href = titleEl ? titleEl.getAttribute('href') : '';
      const id = normalizeTourId(card.dataset.tourId, href);
      const titleObj = extractI18nFromEl(titleEl, titleEl ? titleEl.textContent : card.dataset.tourName);
      const durObj = extractI18nFromEl(durEl, durEl ? durEl.textContent : '');
      const imgSrc = imgEl ? cleanAssetPath(imgEl.getAttribute('src')) : '';

      upsertCatalogEntry(
        id,
        {
          region: card.dataset.region || '',
          image: imgSrc,
          url: href,
          title: titleObj,
          duration: durObj
        },
        true
      );
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', harvestShowcaseCards);
  } else {
    setTimeout(harvestShowcaseCards, 0);
  }

  /* Danh sách mã ưu đãi */
  const VOUCHERS = {
    NOEL2026: {
      code: 'NOEL2026',
      type: 'percent',
      value: 20,
      maxDiscountVnd: 1500000,
      minOrderVnd: 0,
      desc: {
        vi: 'Giảm 20% tổng đơn (tối đa 1.500.000₫) — Độc quyền Noel',
        en: '20% off total (up to $60 USD) — Noel Exclusive',
        zh: '圣诞专享立减20%（最高减 ¥429 CNY）'
      }
    },
    NOELAZURE26: {
      code: 'NOELAZURE26',
      type: 'fixed',
      value: 1500000,
      minOrderVnd: 8000000,
      desc: {
        vi: 'Quà bí mật Noel: Giảm 1.500.000₫ cho đơn từ 8.000.000₫',
        en: 'Secret Noel Gift: $60 USD off orders from $320 USD',
        zh: '圣诞神秘礼盒：满 ¥2,286 CNY 立减 ¥429 CNY'
      }
    },
    FAMILYNOEL: {
      code: 'FAMILYNOEL',
      type: 'fixed',
      value: 1200000,
      minOrderVnd: 0,
      minAdults: 4,
      desc: {
        vi: 'Giảm thẳng 1.200.000₫ cho nhóm từ 4 khách người lớn',
        en: '$48 USD off for groups of 4+ adults',
        zh: '4位及以上成人同行立减 ¥343 CNY'
      }
    },
    WELCOME500: {
      code: 'WELCOME500',
      type: 'fixed',
      value: 500000,
      minOrderVnd: 0,
      desc: {
        vi: 'Chào mừng thành viên mới: Giảm ngay 500.000₫',
        en: 'New Member Welcome: Instant $20 USD off',
        zh: '新会员首单见面礼：立减 ¥143 CNY'
      }
    },
    NORTH15: {
      code: 'NORTH15',
      type: 'percent',
      value: 15,
      region: 'bac',
      minOrderVnd: 0,
      desc: {
        vi: 'Giảm 15% cho các hành trình tuyến Miền Bắc',
        en: '15% off Northern Vietnam itineraries',
        zh: '越南北部精选线路立减15%'
      }
    },
    CENTRAL700: {
      code: 'CENTRAL700',
      type: 'fixed',
      value: 700000,
      region: 'trung',
      minOrderVnd: 0,
      desc: {
        vi: 'Giảm 700.000₫ cho các tuyến di sản Miền Trung',
        en: '$28 USD off Central Vietnam heritage routes',
        zh: '越南中部遗产线路立减 ¥200 CNY'
      }
    },
    SOUTHVIP: {
      code: 'SOUTHVIP',
      type: 'perk',
      value: 0,
      region: 'nam',
      minOrderVnd: 0,
      perkKey: 'cart.perkSouthVip',
      desc: {
        vi: 'Miễn phí xe riêng đưa đón VIP & nâng hạng phòng (Tuyến Miền Nam)',
        en: 'Free private VIP airport transfer & room upgrade (Southern routes)',
        zh: '免费VIP专车接送机与海景房升级（越南南部线路）'
      }
    }
  };

  /* Tính giá và định dạng tiền tệ */
  function getLang() {
    return typeof window.getCurrentLanguage === 'function' ? window.getCurrentLanguage() : 'vi';
  }

  function t(key, fallback) {
    return typeof window.t === 'function' ? window.t(key, fallback || key) : (fallback || key);
  }

  function getCurrencyConfig(langOverride) {
    const lang = langOverride || getLang();
    if (lang === 'en') return { lang: 'en', rate: 26000 };
    if (lang === 'zh') return { lang: 'zh', rate: 3900 };
    return { lang: 'vi', rate: 1 };
  }

  function convertFromVnd(vnd, langOverride) {
    const amount = Math.max(0, Number(vnd) || 0);
    const { rate } = getCurrencyConfig(langOverride);
    return rate === 1 ? Math.round(amount) : Math.round(amount / rate);
  }

  function formatCurrencyAmount(amount, langOverride) {
    const val = Math.max(0, Math.round(Number(amount) || 0));
    const lang = langOverride || getLang();
    if (lang === 'en') {
      return '$' + val.toLocaleString('en-US') + ' USD';
    }
    if (lang === 'zh') {
      return '¥' + val.toLocaleString('en-US') + ' CNY';
    }
    return val.toLocaleString('vi-VN') + '₫';
  }

  function formatMoney(vnd) {
    return formatCurrencyAmount(convertFromVnd(vnd));
  }

  function getDefaultDate(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + (daysAhead || 1));
    return d.toISOString().split('T')[0];
  }

  function getTomorrowDate() {
    return getDefaultDate(1);
  }

  function detectRegion(item) {
    if (item && item.region && ['bac', 'trung', 'nam'].includes(item.region)) return item.region;
    const idStr = String((item && item.id) || '') + ' ' + String((item && item.url) || '');
    const numMatch = idStr.match(/tour-(\d+)/i);
    if (numMatch) {
      const n = parseInt(numMatch[1], 10);
      if (n >= 1 && n <= 5) return 'bac';
      if (n >= 6 && n <= 10) return 'trung';
      if (n >= 11 && n <= 15) return 'nam';
    }
    const titleStr = (typeof item?.title === 'object' ? Object.values(item.title).join(' ') : String(item?.title || '')).toLowerCase();
    if (/hạ long|ha long|sapa|hà giang|ha giang|ninh bình|ninh binh|hà nội|hanoi|miền bắc|north|下龙|沙巴|河内/.test(titleStr)) return 'bac';
    if (/đà nẵng|da nang|hội an|hoi an|huế|hue|quy nhơn|nha trang|phong nha|miền trung|central|岘港|会安|顺化/.test(titleStr)) return 'trung';
    if (/phú quốc|phu quoc|miền tây|mekong|cần thơ|can tho|sài gòn|côn đảo|miền nam|south|富国|湄公|芹苴/.test(titleStr)) return 'nam';
    return '';
  }

  function isUserLoggedIn() {
    try {
      const user = sessionStorage.getItem('tenDangNhap');
      return Boolean(user && String(user).trim().length > 0);
    } catch (e) {
      return false;
    }
  }

  function clearGuestCartStorage() {
    localStorage.removeItem(STORAGE_CART);
    localStorage.removeItem(STORAGE_VOUCHER);
    localStorage.removeItem(STORAGE_WISHLIST);
    localStorage.removeItem(STORAGE_SAVED_VOUCHERS);
  }

  function getSavedVouchersList() {
    if (!isUserLoggedIn()) {
      localStorage.removeItem(STORAGE_SAVED_VOUCHERS);
      return [];
    }
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_SAVED_VOUCHERS) || '[]');
      if (!Array.isArray(raw)) return [];
      const seen = new Set();
      return raw
        .map((c) => String(c || '').trim().toUpperCase())
        .filter((c) => {
          if (!c || !VOUCHERS[c] || seen.has(c)) return false;
          seen.add(c);
          return true;
        });
    } catch (e) {
      return [];
    }
  }

  function saveSavedVouchersList(list) {
    try {
      localStorage.setItem(STORAGE_SAVED_VOUCHERS, JSON.stringify(list));
    } catch (e) {}
  }

  /* Quản lý danh sách yêu thích */
  function getWishlist() {
    if (!isUserLoggedIn()) {
      localStorage.removeItem(STORAGE_WISHLIST);
      return [];
    }
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_WISHLIST) || '[]');
      if (!Array.isArray(raw)) return [];
      const seen = new Set();
      return raw
        .map((id) => normalizeTourId(id))
        .filter((id) => {
          if (!/^tour-\d{2}$/.test(id) || seen.has(id)) return false;
          seen.add(id);
          return true;
        });
    } catch (e) {
      return [];
    }
  }

  function saveWishlist(list) {
    localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(list));
    syncWishlistUI();
  }

  function resolveWishlistTourId(btn) {
    if (!btn) return '';
    const rawAttr = String(btn.dataset.wishlistId || '').trim();
    if (/^tour-\d+$/i.test(rawAttr)) return normalizeTourId(rawAttr);
    const card = btn.closest('.tour-card[data-tour-id]');
    if (card && card.dataset.tourId) return normalizeTourId(card.dataset.tourId);
    const pathMatch = window.location.pathname.match(/tour-(\d+)/i);
    if (pathMatch) return 'tour-' + pathMatch[1].padStart(2, '0');
    return normalizeTourId(rawAttr);
  }

  function syncWishlistUI() {
    const loggedIn = isUserLoggedIn();
    const list = loggedIn ? getWishlist() : [];
    document.querySelectorAll('.tour-wishlist-btn, .btn-wishlist').forEach((btn) => {
      if (!loggedIn) {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
        return;
      }
      const tid = resolveWishlistTourId(btn);
      const isFav = Boolean(tid && list.includes(tid));
      btn.classList.toggle('is-active', isFav);
      btn.setAttribute('aria-pressed', String(isFav));
    });
  }

  function getCart() {
    if (!isUserLoggedIn()) {
      clearGuestCartStorage();
      return [];
    }
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_CART) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw.map((it) => {
        const normId = normalizeTourId(it.id, it.url);
        const meta = getTourMeta(normId, it.url);
        const item = Object.assign({}, it, { id: normId });

        if (TOUR_PRICES_VND[normId]) item.unitPriceVnd = TOUR_PRICES_VND[normId];
        if (!item.region && meta.region) item.region = meta.region;
        if (meta.image) item.image = meta.image;
        if (!isMultiLangComplete(item.title) && isMultiLangComplete(meta.title)) {
          item.title = meta.title;
        }
        if (!isMultiLangComplete(item.duration) && isMultiLangComplete(meta.duration)) {
          item.duration = meta.duration;
        }
        return item;
      });
    } catch (e) {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(STORAGE_CART, JSON.stringify(items));
    syncHeaderBadge(true);
  }

  function getSavedVoucher() {
    if (!isUserLoggedIn()) {
      localStorage.removeItem(STORAGE_VOUCHER);
      return null;
    }
    return localStorage.getItem(STORAGE_VOUCHER) || null;
  }

  function saveVoucher(code) {
    if (code) localStorage.setItem(STORAGE_VOUCHER, code);
    else localStorage.removeItem(STORAGE_VOUCHER);
  }

  function calcItemTotal(item, langOverride) {
    const unitVnd = Number(item.unitPriceVnd) || 0;
    const adults = Math.max(1, Number(item.adults) || 1);
    const children = Math.max(0, Number(item.children) || 0);
    const unitCurr = convertFromVnd(unitVnd, langOverride);
    const childCurr = Math.round(unitCurr * 0.7);
    return adults * unitCurr + children * childCurr;
  }

  function evaluateVoucher(items, code, langOverride) {
    if (!code || !VOUCHERS[code]) {
      return { ok: false, error: t('cart.errVoucherInvalid') };
    }
    const v = VOUCHERS[code];
    const subtotal = items.reduce((sum, it) => sum + calcItemTotal(it, langOverride), 0);
    const totalAdults = items.reduce((sum, it) => sum + Math.max(1, Number(it.adults) || 1), 0);

    if (v.minOrderVnd && subtotal < convertFromVnd(v.minOrderVnd, langOverride)) {
      return {
        ok: false,
        error: t('cart.errVoucherMin').replace('{min}', formatCurrencyAmount(convertFromVnd(v.minOrderVnd, langOverride), langOverride))
      };
    }

    if (v.minAdults && totalAdults < v.minAdults) {
      return {
        ok: false,
        error: t('cart.errVoucherAdults').replace('{n}', String(v.minAdults))
      };
    }

    let eligibleSubtotal = subtotal;
    if (v.region) {
      const matchingItems = items.filter((it) => detectRegion(it) === v.region);
      if (!matchingItems.length) {
        return {
          ok: false,
          error: t('cart.errVoucherRegion').replace('{region}', t('cart.region.' + v.region))
        };
      }
      eligibleSubtotal = matchingItems.reduce((sum, it) => sum + calcItemTotal(it, langOverride), 0);
    }

    let discount = 0;
    let perkText = '';
    if (v.type === 'percent') {
      discount = Math.round((eligibleSubtotal * v.value) / 100);
      if (v.maxDiscountVnd) discount = Math.min(discount, convertFromVnd(v.maxDiscountVnd, langOverride));
    } else if (v.type === 'fixed') {
      discount = Math.min(convertFromVnd(v.value, langOverride), eligibleSubtotal);
    } else if (v.type === 'perk') {
      perkText = t(v.perkKey, 'FREE VIP');
    }

    return { ok: true, discount: Math.min(discount, subtotal), perkText, voucher: v };
  }

  function calcTotals(items, voucherCode, langOverride) {
    const subtotal = items.reduce((sum, it) => sum + calcItemTotal(it, langOverride), 0);
    let discount = 0;
    let perkText = '';
    let validCode = null;

    if (voucherCode) {
      const res = evaluateVoucher(items, voucherCode, langOverride);
      if (res.ok) {
        discount = res.discount;
        perkText = res.perkText;
        validCode = voucherCode;
      }
    }

    return {
      subtotal,
      discount,
      perkText,
      total: Math.max(0, subtotal - discount),
      validCode
    };
  }

  function syncHeaderBadge(bump) {
    const badge = document.getElementById('cart-count');
    if (!badge) return;
    if (!isUserLoggedIn()) {
      clearGuestCartStorage();
      badge.textContent = '0';
      return;
    }
    const items = getCart();
    const totalCount = items.reduce((sum, it) => sum + (Number(it.adults) || 1) + (Number(it.children) || 0), 0);
    badge.textContent = String(totalCount);
    if (bump) {
      badge.classList.remove('is-bumped');
      void badge.offsetWidth;
      badge.classList.add('is-bumped');
      setTimeout(() => badge.classList.remove('is-bumped'), 320);
    }
  }

  function notify(msg, type) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg, type || 'info');
    }
  }

  let loginRedirectTimer = null;
  function requireLoginOrRedirect(msgKey, fallbackMsg) {
    if (isUserLoggedIn()) return true;
    notify(
      t(msgKey || 'toast.loginRequired', fallbackMsg || 'Vui lòng đăng nhập để thêm tour vào giỏ và tiến hành đặt chỗ!'),
      'warning'
    );
    const rootPrefix =
      document.body.dataset.root !== undefined
        ? document.body.dataset.root
        : (window.location.pathname.indexOf('/tours/') !== -1 ? '../' : '');
    if (loginRedirectTimer) clearTimeout(loginRedirectTimer);
    loginRedirectTimer = setTimeout(() => {
      window.location.href = rootPrefix + 'login.html';
    }, 1000);
    return false;
  }

  /* Xử lý thêm tour vào giỏ */
  function addTour(tourObj) {
    if (!isUserLoggedIn()) {
      requireLoginOrRedirect();
      return false;
    }
    if (!tourObj || !tourObj.id) return false;
    const normId = normalizeTourId(tourObj.id, tourObj.url);
    const meta = getTourMeta(normId, tourObj.url);
    const items = getCart();
    const depDate = tourObj.departureDate ? String(tourObj.departureDate) : '';

    const resolvedTitle = isMultiLangComplete(tourObj.title)
      ? tourObj.title
      : isMultiLangComplete(meta.title)
        ? meta.title
        : (typeof tourObj.title === 'object' ? tourObj.title : { vi: tourObj.title, en: tourObj.title, zh: tourObj.title });

    const resolvedDuration = isMultiLangComplete(tourObj.duration)
      ? tourObj.duration
      : isMultiLangComplete(meta.duration)
        ? meta.duration
        : (typeof tourObj.duration === 'object' ? tourObj.duration : { vi: tourObj.duration || '3N2Đ', en: tourObj.duration || '3D2N', zh: tourObj.duration || '3天2晚' });

    const resolvedImage = meta.image || cleanAssetPath(tourObj.image) || 'assets/images/index/p4.avif';
    const existing = items.find(
      (it) => normalizeTourId(it.id, it.url) === normId && (it.departureDate || '') === depDate
    );

    if (existing) {
      existing.adults = Math.min(20, (Number(existing.adults) || 1) + (Number(tourObj.adults) || 1));
      existing.children = Math.min(15, (Number(existing.children) || 0) + (Number(tourObj.children) || 0));
      existing.image = resolvedImage;
      existing.title = resolvedTitle;
      existing.duration = resolvedDuration;
    } else {
      items.push({
        id: normId,
        region: tourObj.region || meta.region || detectRegion({ id: normId, url: tourObj.url, title: resolvedTitle }),
        title: resolvedTitle,
        image: resolvedImage,
        url: cleanAssetPath(tourObj.url) || meta.url || 'index.html#featured-tours',
        duration: resolvedDuration,
        departureDate: depDate,
        unitPriceVnd: TOUR_PRICES_VND[normId] || Number(tourObj.unitPriceVnd) || 5000000,
        adults: Math.max(1, Number(tourObj.adults) || 1),
        children: Math.max(0, Number(tourObj.children) || 0)
      });
    }

    saveCart(items);
    const addedCount = Math.max(1, Number(tourObj.adults) || 1) + Math.max(0, Number(tourObj.children) || 0);
    window.dispatchEvent(
      new CustomEvent('azureCartAdded', {
        detail: { id: normId, image: resolvedImage, count: addedCount }
      })
    );
    notify(t('cart.toastAdded', 'Đã thêm hành trình vào giỏ!'), 'success');
  }

  window.AzureCart = { addTour, getCart, formatMoney, getWishlist, syncWishlistUI };

  document.addEventListener('click', (event) => {
    const wishBtn = event.target.closest('.tour-wishlist-btn, .btn-wishlist');
    if (!wishBtn) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    if (
      !requireLoginOrRedirect(
        'toast.wishlistLoginRequired',
        'Vui lòng đăng nhập để lưu hành trình vào danh sách yêu thích!'
      )
    ) {
      return;
    }

    const tourId = resolveWishlistTourId(wishBtn);
    if (!tourId) return;

    const list = getWishlist();
    const idx = list.indexOf(tourId);
    let added = false;
    if (idx === -1) {
      list.push(tourId);
      added = true;
    } else {
      list.splice(idx, 1);
      added = false;
    }

    saveWishlist(list);
    notify(t(added ? 'toast.wishlistAdded' : 'toast.wishlistRemoved'), added ? 'success' : 'info');
    window.dispatchEvent(new CustomEvent('wishlistChanged', { detail: { list } }));
  }, true);

  document.addEventListener(
    'click',
    (event) => {
      if (event.target.closest('.td-booking-card')) return;
      const btn = event.target.closest('.tour-add-cart-btn, .btn-add-to-cart, .btn-add-cart-quick, button[data-add-cart]');
      if (!btn) return;

      event.preventDefault();
      event.stopImmediatePropagation();
      if (!requireLoginOrRedirect()) return false;

      const card = btn.closest('.tour-card');
      const titleEl = card ? card.querySelector('.tour-card-title a') : null;
      const imgEl = card ? card.querySelector('.tour-card-img') : null;
      const durEl = card ? card.querySelector('.tour-badge-duration span') : null;
      const href = btn.dataset.url || (titleEl ? titleEl.getAttribute('href') : 'index.html');
      const id = normalizeTourId(btn.dataset.tourId || (card && card.dataset.tourId), href);
      const region = btn.dataset.region || (card && card.dataset.region) || '';
      const price = Number(btn.dataset.price || (card && card.dataset.price) || 5000000);

      const titleText = btn.dataset.titleVi || (titleEl ? titleEl.textContent.trim() : (card && card.dataset.tourName) || 'Azure Tour');
      const durText = btn.dataset.duration || (durEl ? durEl.textContent.trim() : '3N2Đ');
      const imgSrc = cleanAssetPath(btn.dataset.image || (imgEl ? imgEl.getAttribute('src') : ''));

      const searchDateVal = document.getElementById('home-search-date')?.value || '';

      const meta = getTourMeta(id, href);
      const titleObj = extractI18nFromEl(titleEl, titleText) || meta.title || {
        vi: btn.dataset.titleVi || titleText,
        en: btn.dataset.titleEn || titleText,
        zh: btn.dataset.titleZh || titleText
      };
      const durObj = extractI18nFromEl(durEl, durText) || meta.duration || {
        vi: durText, en: durText, zh: durText
      };

      upsertCatalogEntry(id, { region, image: imgSrc, url: href, title: titleObj, duration: durObj }, true);

      addTour({
        id,
        region,
        title: titleObj,
        image: imgSrc || meta.image,
        url: href,
        duration: durObj,
        departureDate: searchDateVal,
        unitPriceVnd: price,
        adults: 1,
        children: 0
      });
    },
    true
  );

  document.addEventListener('click', (event) => {
    const bookingCard = event.target.closest('.td-booking-card');
    if (!bookingCard) return;

    const btn = event.target.closest('#btn-book-now, #btn-add-to-cart, .td-booking-actions .btn, button[data-add-cart], button[data-book-now]');
    if (!btn) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    if (!requireLoginOrRedirect()) return;

    const titleEl = document.querySelector('.td-hero-title');
    const imgEl = document.querySelector('.td-hero-frame img');
    const durEl = document.querySelector('[data-i18n="td.spec.duration"], [data-i18n*="duration"], .td-spec-value');
    const priceEl = bookingCard.querySelector('#tour-unit-price, .td-price-main');
    const dateInput = bookingCard.querySelector('#booking-date, .td-date-input');
    const stepVals = bookingCard.querySelectorAll('.td-step-value');

    const fileName = window.location.pathname.split('/').pop() || 'tour-01.html';
    const tourId = normalizeTourId(btn.dataset.tourId || bookingCard.dataset.tourId, fileName);
    const meta = getTourMeta(tourId, 'tours/' + fileName);

    let unitPriceVnd = Number(priceEl?.dataset.price || bookingCard.dataset.price || btn.dataset.price) ||
      Number((priceEl ? priceEl.textContent : '').replace(/[^\d]/g, '')) || 5000000;
    const lang = getLang();
    if (!priceEl?.dataset.price) {
      if (lang === 'en' && unitPriceVnd < 10000) unitPriceVnd *= 26000;
      if (lang === 'zh' && unitPriceVnd < 50000) unitPriceVnd *= 3900;
    }

    const adults = stepVals[0] ? Math.max(1, parseInt(stepVals[0].textContent, 10) || 1) : 1;
    const children = stepVals[1] ? Math.max(0, parseInt(stepVals[1].textContent, 10) || 0) : 0;
    const departureDate = dateInput && dateInput.value ? dateInput.value : '';

    const titleText = stripHtml(titleEl ? titleEl.textContent : 'Azure Vietnam Tour');
    const durText = stripHtml(durEl ? durEl.textContent : '');
    const heroImg = cleanAssetPath(imgEl ? imgEl.getAttribute('src') : '');

    const titleObj = isMultiLangComplete(meta.title)
      ? meta.title
      : extractI18nFromEl(titleEl, titleText) || { vi: titleText, en: titleText, zh: titleText };

    const durObj = extractI18nFromEl(durEl, durText) || (isMultiLangComplete(meta.duration) ? meta.duration : {
      vi: durText || 'Trọn gói',
      en: durText || 'Package',
      zh: durText || '精选行程'
    });

    const unifiedImage = meta.image || heroImg || 'assets/images/index/p4.avif';
    upsertCatalogEntry(tourId, { image: unifiedImage, url: 'tours/' + fileName, title: titleObj, duration: durObj }, false);

    addTour({
      id: tourId,
      region: meta.region || detectRegion({ id: tourId, url: fileName, title: titleObj }),
      title: titleObj,
      image: unifiedImage,
      url: 'tours/' + fileName,
      duration: durObj,
      departureDate,
      unitPriceVnd,
      adults,
      children
    });

    const isBookNow = btn.matches('#btn-book-now, [data-book-now], .btn-gold') || /đặt|book|立即/i.test(btn.textContent);
    if (isBookNow) {
      const rootPrefix = document.body.dataset.root || '../';
      window.location.href = rootPrefix + 'cart.html';
    }
  }, true);

  syncHeaderBadge(false);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncWishlistUI);
  } else {
    syncWishlistUI();
  }

  /* Giao diện giỏ hàng và thanh toán */
  if (document.body.dataset.page !== 'cart') return;

  let currentStep = 1;
  let activePayMethod = 'vietqr';
  const transferMemo = 'AZURE-' + Math.floor(100000 + Math.random() * 900000);

  const memoEl = document.getElementById('demo-transfer-memo');
  const copyMemoBtn = document.getElementById('btn-copy-memo');
  if (memoEl) memoEl.textContent = transferMemo;
  if (copyMemoBtn) copyMemoBtn.dataset.copyText = transferMemo;

  function setStep(step) {
    currentStep = step;
    document.querySelectorAll('.checkout-step-view').forEach((v, idx) => {
      v.classList.toggle('is-active', idx + 1 === step);
    });
    document.querySelectorAll('#checkout-stepper .stepper-item').forEach((item) => {
      const s = Number(item.dataset.step);
      item.classList.toggle('is-active', s === step);
      item.classList.toggle('is-completed', s < step);
      const btn = item.querySelector('.stepper-btn');
      if (btn) btn.disabled = !(s === 1 && step === 2);
    });
    const wishSection = document.getElementById('cart-wishlist-section');
    if (wishSection) wishSection.hidden = step !== 1;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getLocalized(val) {
    if (typeof val === 'string') return val;
    const lang = getLang();
    return (val && (val[lang] || val.vi || val.en)) || '';
  }

  function hideVoucherError() {
    const msgEl = document.getElementById('voucher-message');
    if (msgEl) {
      msgEl.hidden = true;
      msgEl.textContent = '';
    }
  }

  function renderVoucherSuggestions() {
    const wrap = document.getElementById('voucher-suggestions');
    if (!wrap) return;
    const lang = getLang();
    wrap.innerHTML = Object.values(VOUCHERS)
      .map(
        (v) => `
        <div class="voucher-suggest-item">
          <div>
            <span class="voucher-suggest-code">${v.code}</span>
            <span class="voucher-suggest-desc">${v.desc[lang] || v.desc.vi}</span>
          </div>
          <button type="button" class="btn btn-outline btn-sm js-quick-voucher" data-code="${v.code}">
            ${t('cart.useNowBtn', 'Dùng ngay')}
          </button>
        </div>`
      )
      .join('');
  }

  function renderCart() {
    const items = getCart();
    const emptyEl = document.getElementById('cart-empty-state');
    const filledEl = document.getElementById('cart-filled-layout');
    const listEl = document.getElementById('cart-items-list');
    const countBadge = document.getElementById('cart-total-items-badge');

    if (countBadge) countBadge.textContent = String(items.length);

    if (!items.length) {
      if (listEl) listEl.innerHTML = '';
      saveVoucher(null);
      hideVoucherError();
      updateSummaries();
      if (emptyEl) emptyEl.hidden = false;
      if (filledEl) filledEl.hidden = true;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;
    if (filledEl) filledEl.hidden = false;

    const minDate = getTomorrowDate();
    listEl.innerHTML = items
      .map(
        (item, idx) => `
      <article class="cart-item-card" data-idx="${idx}">
        <a href="${item.url}" class="cart-item-thumb">
          <img src="${item.image}" alt="${getLocalized(item.title)}" loading="lazy" />
        </a>
        <div class="cart-item-body">
          <div class="cart-item-top">
            <div>
              <a href="${item.url}" class="cart-item-title">${getLocalized(item.title)}</a>
              <div style="margin-top:4px;"><span class="badge badge-secondary">${getLocalized(item.duration)}</span></div>
            </div>
            <button type="button" class="cart-item-remove js-remove-item" data-idx="${idx}" aria-label="Xóa tour">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
            </button>
          </div>

          <div class="cart-item-controls">
            <div class="cart-ctrl-group">
              <span class="cart-ctrl-label">${t('cart.departureDate', 'Ngày khởi hành')}</span>
              <input
                type="date"
                class="cart-date-input js-item-date ${!item.departureDate ? 'is-missing' : ''}"
                data-idx="${idx}"
                min="${minDate}"
                value="${item.departureDate || ''}"
              />
              ${!item.departureDate ? `<span class="cart-date-hint">${t('cart.chooseDateHint', 'Vui lòng chọn ngày khởi hành')}</span>` : ''}
            </div>

            <div class="cart-ctrl-group">
              <span class="cart-ctrl-label">${t('cart.adults', 'Người lớn')}</span>
              <div class="cart-stepper">
                <button type="button" class="cart-step-btn js-step" data-idx="${idx}" data-field="adults" data-delta="-1">−</button>
                <span class="cart-step-val">${item.adults}</span>
                <button type="button" class="cart-step-btn js-step" data-idx="${idx}" data-field="adults" data-delta="1">+</button>
              </div>
            </div>

            <div class="cart-ctrl-group">
              <span class="cart-ctrl-label">${t('cart.children', 'Trẻ em (70%)')}</span>
              <div class="cart-stepper">
                <button type="button" class="cart-step-btn js-step" data-idx="${idx}" data-field="children" data-delta="-1">−</button>
                <span class="cart-step-val">${item.children}</span>
                <button type="button" class="cart-step-btn js-step" data-idx="${idx}" data-field="children" data-delta="1">+</button>
              </div>
            </div>
          </div>

          <div class="cart-item-footer">
            <span class="cart-unit-price">${t('cart.unitPrice', 'Đơn giá')}: ${formatMoney(item.unitPriceVnd)}</span>
            <strong class="cart-line-total">${formatCurrencyAmount(calcItemTotal(item))}</strong>
          </div>
        </div>
      </article>`
      )
      .join('');

    updateSummaries();
    renderVoucherSuggestions();
  }

  function updateSummaries() {
    const items = getCart();
    const savedCode = getSavedVoucher();
    const { subtotal, discount, perkText, total, validCode } = calcTotals(items, savedCode);

    if (savedCode && !validCode) {
      saveVoucher(null);
      if (items.length) notify(t('cart.toastVoucherInvalidDrop'), 'warning');
    }

    const chip = document.getElementById('voucher-active-chip');
    const chipCode = document.getElementById('voucher-chip-code');
    if (chip && chipCode) {
      chip.hidden = !validCode;
      chipCode.textContent = validCode || '';
    }

    ['summary-subtotal', 'co-summary-subtotal'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = formatCurrencyAmount(subtotal);
    });

    const showDiscount = discount > 0 || Boolean(perkText);
    const discountDisplay = perkText || ('-' + formatCurrencyAmount(discount));

    ['summary-discount-row', 'co-summary-discount-row'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.hidden = !showDiscount;
    });

    ['summary-discount', 'co-summary-discount'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = discountDisplay;
    });

    ['summary-total', 'co-summary-total'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = formatCurrencyAmount(total);
    });

    const confirmAmount = document.getElementById('btn-confirm-amount');
    if (confirmAmount) confirmAmount.textContent = '• ' + formatCurrencyAmount(total);

    const miniList = document.getElementById('checkout-mini-list');
    if (miniList) {
      miniList.innerHTML = items
        .map(
          (it) => `
        <div class="checkout-mini-item">
          <div>
            <strong>${getLocalized(it.title)}</strong>
            <span>${it.departureDate || t('cart.chooseDateHint')} • ${it.adults} ${t('cart.adults')}${it.children ? ', ' + it.children + ' ' + t('cart.children') : ''}</span>
          </div>
          <strong>${formatCurrencyAmount(calcItemTotal(it))}</strong>
        </div>`
        )
        .join('');
    }
  }

  document.getElementById('cart-items-list')?.addEventListener('click', (e) => {
    const stepBtn = e.target.closest('.js-step');
    if (stepBtn) {
      const idx = Number(stepBtn.dataset.idx);
      const field = stepBtn.dataset.field;
      const delta = Number(stepBtn.dataset.delta);
      const items = getCart();
      if (!items[idx]) return;
      const min = field === 'adults' ? 1 : 0;
      const max = field === 'adults' ? 20 : 15;
      items[idx][field] = Math.min(max, Math.max(min, (Number(items[idx][field]) || 0) + delta));
      saveCart(items);
      renderCart();
      return;
    }

    const rmBtn = e.target.closest('.js-remove-item');
    if (rmBtn) {
      const idx = Number(rmBtn.dataset.idx);
      const card = rmBtn.closest('.cart-item-card');
      if (card) card.classList.add('is-removing');
      setTimeout(() => {
        const items = getCart();
        items.splice(idx, 1);
        saveCart(items);
        renderCart();
      }, 220);
    }
  });

  document.getElementById('cart-items-list')?.addEventListener('change', (e) => {
    if (!e.target.classList.contains('js-item-date')) return;
    const idx = Number(e.target.dataset.idx);
    const items = getCart();
    if (!items[idx]) return;
    items[idx].departureDate = e.target.value;
    saveCart(items);
    renderCart();
  });

  document.getElementById('btn-clear-cart')?.addEventListener('click', () => {
    if (!window.confirm(t('cart.confirmClear'))) return;
    saveCart([]);
    saveVoucher(null);
    hideVoucherError();
    renderCart();
    notify(t('cart.toastCleared'), 'info');
  });

  function applyVoucherCode(rawCode) {
    const code = String(rawCode || '').toUpperCase().trim();
    const msgEl = document.getElementById('voucher-message');
    const items = getCart();
    const res = evaluateVoucher(items, code);

    if (!res.ok) {
      if (msgEl) {
        msgEl.textContent = res.error;
        msgEl.className = 'voucher-feedback is-error';
        msgEl.hidden = false;
      }
      return;
    }

    saveVoucher(code);
    hideVoucherError();
    const input = document.getElementById('voucher-input');
    if (input) input.value = '';
    updateSummaries();
    renderSavedVouchers();
    notify(t('cart.toastVoucherApplied') + ' (' + code + ')', 'success');
  }

  document.getElementById('btn-apply-voucher')?.addEventListener('click', () => {
    applyVoucherCode(document.getElementById('voucher-input')?.value);
  });

  document.getElementById('voucher-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyVoucherCode(e.target.value);
    }
  });

  document.getElementById('btn-remove-voucher')?.addEventListener('click', () => {
    saveVoucher(null);
    hideVoucherError();
    const input = document.getElementById('voucher-input');
    if (input) input.value = '';
    updateSummaries();
    renderSavedVouchers();
    notify(t('cart.toastVoucherRemoved'), 'info');
  });

  document.getElementById('btn-toggle-vouchers')?.addEventListener('click', (e) => {
    const box = document.getElementById('voucher-suggestions');
    if (!box) return;
    const isHidden = box.hidden;
    box.hidden = !isHidden;
    e.currentTarget.setAttribute('aria-expanded', String(isHidden));
  });

  document.getElementById('voucher-suggestions')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.js-quick-voucher');
    if (!btn) return;
    applyVoucherCode(btn.dataset.code);
  });

  document.getElementById('btn-proceed-checkout')?.addEventListener('click', () => {
    if (!requireLoginOrRedirect()) return;
    const items = getCart();
    if (!items.length) return;

    const minDate = getTomorrowDate();
    const missingIdx = items.findIndex((it) => !it.departureDate || it.departureDate < minDate);
    if (missingIdx !== -1) {
      notify(t('cart.errMissingDate'), 'warning');
      const targetInput = document.querySelector(`.js-item-date[data-idx="${missingIdx}"]`);
      if (targetInput) {
        targetInput.classList.add('is-missing');
        targetInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetInput.focus();
      }
      return;
    }

    updateSummaries();
    setStep(2);
  });

  document.getElementById('btn-back-to-cart')?.addEventListener('click', () => setStep(1));
  document.querySelector('[data-goto-step="1"]')?.addEventListener('click', () => {
    if (currentStep === 2) setStep(1);
  });

  document.querySelectorAll('.payment-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePayMethod = btn.dataset.payTab;
      document.querySelectorAll('.payment-tab-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.payment-panel').forEach((p) => {
        p.classList.toggle('is-active', p.id === 'pay-panel-' + activePayMethod);
      });
    });
  });

  document.querySelectorAll('.wallet-option').forEach((opt) => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.wallet-option').forEach((o) => o.classList.remove('is-selected'));
      opt.classList.add('is-selected');
    });
  });

  document.addEventListener('click', (e) => {
    const copyBtn = e.target.closest('.btn-copy-mini');
    if (!copyBtn) return;
    const text = copyBtn.dataset.copyText;
    if (navigator.clipboard && text) {
      navigator.clipboard.writeText(text).then(() => notify(t('cart.toastCopied'), 'success'));
    }
  });

  const cardNumInput = document.getElementById('card-number');
  const cardHolderInput = document.getElementById('card-holder');
  const cardExpInput = document.getElementById('card-expiry');

  cardNumInput?.addEventListener('input', () => {
    const digits = cardNumInput.value.replace(/\D/g, '').slice(0, 16);
    cardNumInput.value = digits.replace(/(.{4})/g, '$1 ').trim();
    document.getElementById('card-preview-num').textContent = cardNumInput.value || '4242 •••• •••• 4242';
  });

  cardHolderInput?.addEventListener('input', () => {
    document.getElementById('card-preview-name').textContent = cardHolderInput.value.toUpperCase() || 'AZURE TRAVELER';
  });

  cardExpInput?.addEventListener('input', () => {
    let v = cardExpInput.value.replace(/\D/g, '').slice(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
    cardExpInput.value = v;
    document.getElementById('card-preview-exp').textContent = v || '12/28';
  });

  function setFieldError(name, msg) {
    const errEl = document.querySelector(`[data-error-for="${name}"]`);
    if (errEl) errEl.textContent = msg || '';
  }

  document.getElementById('checkout-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!requireLoginOrRedirect()) return;
    let valid = true;

    const fullname = document.getElementById('co-fullname').value.trim();
    const email = document.getElementById('co-email').value.trim();
    const phone = document.getElementById('co-phone').value.replace(/\s+/g, '');
    const notes = document.getElementById('co-notes').value.trim();

    ['fullname', 'email', 'phone', 'cardNumber', 'cardHolder', 'cardExpiry', 'cardCvv'].forEach((k) => setFieldError(k, ''));

    if (fullname.length < 2) { setFieldError('fullname', t('cart.errName')); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError('email', t('cart.errEmail')); valid = false; }
    if (!/^\d{9,11}$/.test(phone)) { setFieldError('phone', t('cart.errPhone')); valid = false; }

    if (activePayMethod === 'card') {
      const cNum = cardNumInput.value.replace(/\s/g, '');
      const cHolder = cardHolderInput.value.trim();
      const cExp = cardExpInput.value.trim();
      const cCvv = document.getElementById('card-cvv').value.trim();
      if (cNum.length < 16) { setFieldError('cardNumber', t('cart.errCardNum')); valid = false; }
      if (cHolder.length < 2) { setFieldError('cardHolder', t('cart.errCardHolder')); valid = false; }
      if (!/^\d{2}\/\d{2}$/.test(cExp)) { setFieldError('cardExpiry', t('cart.errCardExp')); valid = false; }
      if (!/^\d{3}$/.test(cCvv)) { setFieldError('cardCvv', t('cart.errCardCvv')); valid = false; }
    }

    if (!valid) return;

    const overlay = document.getElementById('checkout-loading-overlay');
    if (overlay) overlay.hidden = false;

    const items = getCart();
    const totalsVnd = calcTotals(items, getSavedVoucher(), 'vi');
    const payLabelMap = {
      vietqr: t('cart.payVietQR'),
      card: t('cart.payCard'),
      ewallet: document.querySelector('input[name="ewalletType"]:checked')?.value || 'MoMo'
    };

    const order = {
      code: '#AZV-' + Math.floor(100000 + Math.random() * 900000),
      createdAt: new Date().toLocaleString(getLang() === 'vi' ? 'vi-VN' : getLang() === 'zh' ? 'zh-CN' : 'en-US'),
      payMethod: payLabelMap[activePayMethod],
      customer: { fullname, email, phone, notes },
      items,
      voucherCode: totalsVnd.validCode,
      perkText: totalsVnd.perkText,
      totalVnd: totalsVnd.total
    };

    setTimeout(() => {
      if (overlay) overlay.hidden = true;
      localStorage.setItem(STORAGE_LAST_ORDER, JSON.stringify(order));
      saveCart([]);
      saveVoucher(null);
      renderETicket(order);
      setStep(3);
      if (typeof window.confetti === 'function') {
        window.confetti({ particleCount: 75, spread: 68, origin: { y: 0.6 } });
      }
    }, 1500);
  });

  function renderETicket(order) {
    if (!order) return;
    const etTotals = calcTotals(order.items || [], order.voucherCode);
    document.getElementById('et-booking-code').textContent = order.code;
    document.getElementById('et-booking-date').textContent = order.createdAt;
    document.getElementById('et-pay-method').textContent = order.payMethod;
    document.getElementById('et-customer-name').textContent = order.customer.fullname;
    document.getElementById('et-customer-contact').textContent = `${order.customer.email} • ${order.customer.phone}`;
    document.getElementById('et-customer-notes').textContent = [order.customer.notes, order.perkText].filter(Boolean).join(' • ');
    document.getElementById('et-total-paid').textContent = formatCurrencyAmount(etTotals.total);

    document.getElementById('et-tours-list').innerHTML = order.items
      .map(
        (it) => `
      <div class="eticket-tour-row">
        <div>
          <strong>${getLocalized(it.title)}</strong><br/>
          <small>${it.departureDate} • ${it.adults} ${t('cart.adults')}${it.children ? ', ' + it.children + ' ' + t('cart.children') : ''}</small>
        </div>
        <strong>${formatCurrencyAmount(calcItemTotal(it))}</strong>
      </div>`
      )
      .join('');
  }

  document.getElementById('btn-print-eticket')?.addEventListener('click', () => window.print());

  /* Hiển thị danh sách yêu thích */
  function renderWishlist() {
    const gridEl = document.getElementById('wishlist-items-grid');
    const emptyEl = document.getElementById('wishlist-empty-state');
    const countBadge = document.getElementById('wishlist-count-badge');
    if (!gridEl || !emptyEl) return;

    const ids = getWishlist();
    if (countBadge) countBadge.textContent = String(ids.length);

    if (!ids.length) {
      gridEl.innerHTML = '';
      gridEl.hidden = true;
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    gridEl.hidden = false;

    const fromPriceLabel = t('common.fromPrice', 'Giá từ');
    const viewDetailsLabel = t('common.viewDetails', 'Xem chi tiết');
    const addToCartLabel = t('cart.wishlistAddToCart', 'Thêm vào giỏ');
    const removeLabel = t('cart.wishlistRemove', 'Bỏ yêu thích');

    gridEl.innerHTML = ids
      .map((tourId) => {
        const meta = TOUR_CATALOG_DEFAULT[tourId] || getTourMeta(tourId);
        const priceVnd = TOUR_PRICES_VND[tourId] || 5000000;
        const oldPriceVnd = meta.oldPriceVnd || 0;
        const imgSrc = (TOUR_CATALOG_DEFAULT[tourId] && TOUR_CATALOG_DEFAULT[tourId].image) || meta.image || 'assets/images/index/p4.avif';
        const url = meta.url || `tours/${tourId}.html`;
        const titleText = getLocalized(meta.title) || tourId;
        const durText = getLocalized(meta.duration) || '';
        const locText = getLocalized(meta.location) || '';

        return `
      <article class="tour-card" data-tour-id="${tourId}" data-region="${meta.region || ''}" data-price="${priceVnd}">
        <div class="tour-card-media">
          <img src="${imgSrc}" alt="${titleText}" class="tour-card-img" loading="lazy" />
          <div class="tour-card-badges">
            <span class="tour-badge-duration">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
              </svg>
              <span data-i18n="">${durText}</span>
            </span>
          </div>
        </div>
        <div class="tour-card-body">
          ${locText ? `
          <div class="tour-card-meta">
            <span class="tour-card-location">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              <span>${locText}</span>
            </span>
          </div>` : ''}
          <h3 class="tour-card-title">
            <a href="${url}">${titleText}</a>
          </h3>
          <div class="tour-price-group" style="margin-top: auto;">
            <span class="tour-price-label">${fromPriceLabel}</span>
            ${oldPriceVnd ? `<span class="tour-price-old" data-price-old="${oldPriceVnd}">${formatMoney(oldPriceVnd)}</span>` : ''}
            <span class="tour-price-current">${formatMoney(priceVnd)}</span>
          </div>
          <div class="wishlist-card-actions">
            <a href="${url}" class="btn btn-outline">${viewDetailsLabel}</a>
            <button type="button" class="btn btn-primary js-wishlist-add-cart" data-tour-id="${tourId}">
              ${addToCartLabel}
            </button>
            <button type="button" class="wishlist-remove-btn js-wishlist-remove" data-tour-id="${tourId}">
              ${removeLabel}
            </button>
          </div>
        </div>
      </article>`;
      })
      .join('');
  }

  document.getElementById('wishlist-items-grid')?.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.js-wishlist-add-cart');
    if (addBtn) {
      if (!requireLoginOrRedirect()) return;
      const tourId = normalizeTourId(addBtn.dataset.tourId);
      const meta = TOUR_CATALOG_DEFAULT[tourId] || getTourMeta(tourId);
      addTour({
        id: tourId,
        region: meta.region || detectRegion({ id: tourId }),
        title: meta.title,
        image: (TOUR_CATALOG_DEFAULT[tourId] && TOUR_CATALOG_DEFAULT[tourId].image) || meta.image,
        url: meta.url || `tours/${tourId}.html`,
        duration: meta.duration,
        departureDate: '',
        unitPriceVnd: TOUR_PRICES_VND[tourId] || 5000000,
        adults: 1,
        children: 0
      });
      renderCart();
      return;
    }

    const rmBtn = e.target.closest('.js-wishlist-remove');
    if (rmBtn) {
      const tourId = normalizeTourId(rmBtn.dataset.tourId);
      const list = getWishlist().filter((id) => id !== tourId);
      saveWishlist(list);
      renderWishlist();
      notify(t('toast.wishlistRemoved', 'Đã bỏ tour khỏi danh sách yêu thích.'), 'info');
    }
  });

  window.addEventListener('wishlistChanged', renderWishlist);

  function renderSavedVouchers() {
    const gridEl = document.getElementById('saved-vouchers-grid');
    const emptyEl = document.getElementById('saved-vouchers-empty');
    const countBadge = document.getElementById('saved-vouchers-count-badge');
    if (!gridEl || !emptyEl) return;

    const codes = getSavedVouchersList();
    if (countBadge) countBadge.textContent = String(codes.length);

    if (!codes.length) {
      gridEl.innerHTML = '';
      gridEl.hidden = true;
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    gridEl.hidden = false;

    const activeCode = getSavedVoucher();
    const applyLabel = t('cart.savedVoucherApply', 'Áp dụng');
    const appliedLabel = t('cart.savedVoucherApplied', 'Đang áp dụng');
    const removeLabel = t('cart.savedVoucherRemove', 'Xóa');

    gridEl.innerHTML = codes
      .map((code) => {
        const v = VOUCHERS[code];
        const descText = v ? getLocalized(v.desc) : '';
        const isApplied = activeCode === code;
        return `
      <article class="saved-voucher-card${isApplied ? ' is-applied' : ''}" data-voucher-code="${code}">
        <div>
          <div class="saved-voucher-top">
            <span class="saved-voucher-code">${code}</span>
            ${isApplied ? `<span class="saved-voucher-badge">${appliedLabel}</span>` : ''}
          </div>
          <p class="saved-voucher-desc" style="margin-top: 10px;">${descText}</p>
        </div>
        <div class="saved-voucher-actions">
          <button type="button" class="btn btn-primary js-saved-voucher-apply" data-code="${code}">
            ${isApplied ? appliedLabel : applyLabel}
          </button>
          <button type="button" class="wishlist-remove-btn js-saved-voucher-remove" data-code="${code}">
            ${removeLabel}
          </button>
        </div>
      </article>`;
      })
      .join('');
  }

  document.getElementById('saved-vouchers-grid')?.addEventListener('click', (e) => {
    const applyBtn = e.target.closest('.js-saved-voucher-apply');
    if (applyBtn) {
      if (!requireLoginOrRedirect()) return;
      const code = (applyBtn.dataset.code || '').trim().toUpperCase();
      if (!code) return;
      const items = getCart();
      if (!items.length) {
        notify(t('cart.savedVoucherEmptyCart', 'Hãy thêm ít nhất 1 hành trình vào giỏ trước khi áp dụng mã ưu đãi.'), 'warning');
        return;
      }
      const input = document.getElementById('voucher-input');
      if (input) input.value = code;
      applyVoucherCode(code);
      if (currentStep !== 1) goToStep(1);
      document.querySelector('.cart-summary-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const rmBtn = e.target.closest('.js-saved-voucher-remove');
    if (rmBtn) {
      const code = (rmBtn.dataset.code || '').trim().toUpperCase();
      const next = getSavedVouchersList().filter((c) => c !== code);
      saveSavedVouchersList(next);
      renderSavedVouchers();
      notify(t('vc.ui.removedToast', 'Đã gỡ mã ưu đãi khỏi ví của bạn.'), 'info');
    }
  });

  function syncPage() {
    document.title = t('cart.pageTitle', document.title);
    if (currentStep === 1 || currentStep === 2) {
      renderCart();
    } else if (currentStep === 3) {
      const last = JSON.parse(localStorage.getItem(STORAGE_LAST_ORDER) || 'null');
      if (last) renderETicket(last);
    }
    renderSavedVouchers();
    renderWishlist();
  }

  window.addEventListener('languageChanged', syncPage);
  renderCart();
  renderSavedVouchers();
  renderWishlist();
  syncPage();
})();
