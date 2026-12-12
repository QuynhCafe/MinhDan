/* BẢNG MENU ĐÊM — sửa tệp này là menu tự đổi.
   Mỗi ly một khối. Các trường:
     id          mã ly, cũng là tên tệp trang (ví dụ bitter-hour.html)
     thu_tu      số thứ tự trên menu
     ten_en      tên tiếng Anh, in phía trên
     ten_vn      dòng tiếng Việt, in phía dưới (để trống "" nếu tên đã là tiếng Việt)
     album       tên album hoặc danh sách phát trên kênh
     playlist    mã danh sách phát YouTube (để trống "" nếu chưa có album)
     trang_thai  "mo" là đang mở, "sap-mo" là sắp mở
     mo_ta       một hai câu giới thiệu
     gioi_thieu_album  nguyên văn phần giới thiệu album trong mục About trên YouTube
                 (để trống "" nếu album chưa có phần giới thiệu)
   Thêm ly: chép một khối, sửa nội dung, nhớ dấu phẩy giữa các khối.
   Ly nào chưa có album thì để playlist: "" và trang_thai: "sap-mo".
   Trong mo_ta, chữ nằm giữa [[ và ]] là phần mới thêm, sẽ được tô vàng trên bảng menu. */

window.DATA_MENU = [
  {
    id: "a-cup-of-tea",
    thu_tu: 1,
    ten_en: "A Cup Of Tea",
    ten_vn: "Một Tách Trà Đêm",
    album: "Lá Từ Bi - Những dòng nhạc yên",
    playlist: "PLNw-vRfq5py0QnIEOk7NjAgM6BEuAsODO",
    trang_thai: "mo",
    mo_ta: "Thanh dịu như người, trầm lắng như tôi - những kẻ mơ đời qua mắt khổ.",
    gioi_thieu_album: "Âm hưởng Ambient trải dài, như trái tim người giữa muôn vàn biến thiên. Sự tự mị nào soi rọi được phận đời, xoa dịu được những chấp niệm để trả tim người về với sự thanh thản vô vi?",
  },
  {
    id: "ca-phe-sua-da",
    thu_tu: 2,
    ten_en: "House Beans",
    ten_vn: "Cà Phê Sữa Đá",
    album: "Homesick Beats - Quê Hương Trong Hành Lý",
    playlist: "PLRaAsKh1mdB8",
    trang_thai: "mo",
    mo_ta: "Ly của những người nhớ nhà. Vị ngọt dịu và đắng đậm quyện vào nhau như nụ cười của Mẹ, ánh mắt của Cha, một góc phố rong rêu, một ngày xưa thương quen đến lạ.",
    gioi_thieu_album: "Tiếng bếp lửa, tiếng mưa rơi trên mái tôn, tiếng gọi ăn cơm, thời gian như đánh đố. Nỗi nhớ nhà chưa bao giờ là dễ dàng cho những kẻ tha hương. Như chiếc vé tàu về muộn, như ký ức tuổi thơ còn giăng kín phố phường. Ta về thôi, về với những người ta rất thương.",
  },
  {
    id: "slow-drip",
    thu_tu: 3,
    ten_en: "Slow Drip",
    ten_vn: "Cà Phê Phin",
    album: "Mélodie d'Orient – Giai điệu Phương Đông Đầy Hoài Niệm",
    playlist: "PLBrCV-VNZ9i4",
    trang_thai: "mo",
    mo_ta: "Thời gian thêu thùa đắng đót. Từng giọt chậm rơi, thời gian… vẫn là thời gian nhắc ta thôi những vội vàng.",
    gioi_thieu_album: "Từng giọt cà phê rơi chậm, chắt chiu như tiếng đàn kéo dài qua miền hoài cổ. Nơi có những dòng chữ đẫm mật, đặc quánh như nhựa trầm, cổ xưa như rêu phong. Để lòng người nơi viễn phương còn  vẹn nguyên hơi ấm, rất thân quen.",
  },
  {
    id: "mot-shot-espresso",
    thu_tu: 4,
    ten_en: "Single Espresso",
    ten_vn: "Một Shot Espresso",
    album: "Guitar – Những Ngón Gầy",
    playlist: "PLNhzLjS5ojQU",
    trang_thai: "mo",
    mo_ta: "Guitar - mộc mạc và chân thành, như cà phê trong một shot cô đặc, rất ít, đậm và da diết như đêm.",
    gioi_thieu_album: "Trả âm nhạc về với bản ngã nguyên sơ nhất. Mộc mạc, chân thật và nhói buốt, album này là tri kỷ thinh lặng, ngồi lại cùng ta trong những đêm dài độc thoại, nghe giọt buồn rơi miên man giữa vũng lầy năm tháng. Đắng và đậm vừa đủ để thương ngày.",
  },
  {
    id: "long-black",
    thu_tu: 5,
    ten_en: "Long Black",
    ten_vn: "Cà Phê Đen",
    album: "Beat For Lovers & Kin",
    playlist: "PLNw-vRfq5py2wmKZPP1e-onhS27K7GMD1",
    trang_thai: "mo",
    mo_ta: "Dành cho những trái tim đã qua nhiều thăng trầm, lặng yên trong vị đắng sâu. Một góc riêng để kể những câu chuyện với chính mình.",
    gioi_thieu_album: "Là dòng chảy vô tận của ngôn từ và thời gian, mộc mạc mà tự do như ly cà phê đen đá tan gắt giữa ngày nắng, như nhịp thở tinh khôi của thành phố buổi sớm mai. Album này gói gọn những chiếc beats nhẹ và từng khoảng lặng rất sâu của lòng người. Vốn dĩ, ai rồi cũng muốn gột rửa đi muôn vàn chao chát cuộc trần ai, chắt chiu giữ lại một tuổi trẻ rực rỡ. Nơi những khờ dại ngây ngô vẫn còn vẹn nguyên, long lanh như bình minh.",
  },
  {
    id: "bitter-hour",
    thu_tu: 6,
    ten_en: "Bitter Hour",
    ten_vn: "100% Cacao",
    album: "Urban Midnight – Sài Gòn 2AM",
    playlist: "PLNw-vRfq5py1nrVdUarjIuko5wZbGim71",
    trang_thai: "mo",
    mo_ta: "Vị Cacao nguyên chất, không đường. Ly của những đêm Sài Gòn khuya rất khuya.",
    gioi_thieu_album: "Mỗi thành phố đều giữ lại một phần tuổi trẻ của ai đó. Con hẻm cũ, tiếng còi xe, bữa cơm khuya, tiếng rao ăn sâu vào ký ức, những chiếc lá gòn rơi trên vai áo... Phải chăng, nơi không gian đô thị, sự hiện đại và nỗi cô đơn luôn tồn tại song song. Những giai điệu Neo-Blues kết hợp cùng flow Rap thủ thỉ như nhịp thở, như sự bối rối của trái tim người... giữa xô xát thế thời, giữa tục luỵ phồn hoa.",
  },
  {
    id: "negroni-cigar",
    thu_tu: 7,
    ten_en: "No More Negroni",
    ten_vn: "Sau 0 giờ · không cồn",
    album: "Salted Souls",
    playlist: "PLJRwBPulPl0s",
    trang_thai: "mo",
    mo_ta: "Vị giác sắc gọn sau nửa đêm. Quán không rót rượu, chỉ rót những câu chữ thật lòng cho người đang say. Và… bạn có thích Negroni không?",
    gioi_thieu_album: "Cùng lắng chìm vào thứ ma lực của sự từng trải. Căn phòng tình ca, có men, khói, nến và nỗi nhớ - quên. Những mùa cũ đã đi qua từ rất lâu, trầm đắng như vị Negroni trong lòng đêm. Nghe Slow Blues, nghe những vết sẹo đã vắt kiệt lòng qua cay đắng. Uống trọn đêm, để rồi mai... lại nồng nàn ôm đón lấy bình minh.",
  },
  {
    id: "doppio",
    thu_tu: 8,
    ten_en: "Doppio",
    ten_vn: "Hai Shot Đậm Đắng",
    album: "Nốt Blues",
    playlist: "PLHdlgX_IhP-I",
    trang_thai: "mo",
    mo_ta: "Những quãng trầm blue note và rubato hoà quyện vào nhau, double shots, đắng quắt quay để lòng kịp lắng.",
    gioi_thieu_album: "Blues không vội vã giãi bày, chỉ lặng lẽ ấp ôm những vết xước chưa kịp lành, cho phép nỗi buồn kéo dài thành một thứ âm thanh thản nhiên tự tại. Đắng gắt đầu lưỡi, ấm ran nơi lồng ngực và vừa đủ tỉnh táo để nhìn thẳng vào trái tim mình, vừa đủ đảo chao để thả trôi bao kiềm nén. Để rồi trái tim lại xanh, trong lành, e thẹn, nguyên sơ.",
  },
  {
    id: "redwine",
    thu_tu: 9,
    ten_en: "A Glass Of Redwine",
    ten_vn: "Rượu Chát Không Cồn",
    album: "Đơn ca & hợp xướng",
    playlist: "",
    trang_thai: "mo",
    mo_ta: "Không khí của chorale cùng orchestra, nồng nàn và kiều diễm. Như tình đầu, như trăm năm, như những đoá tình chín mọng âm thầm.",
    gioi_thieu_album: "Như tiếng chuông ngân vang qua vòm đá lạnh, như nhịp trống hành hương dội giữa đại ngàn. Giai điệu trầm lại bổng, chát nồng như rượu vang, như một nghi thức say mê.",
  },
  {
    id: "classic-coldbrew",
    thu_tu: 10,
    ten_en: "Classic Coldbrew",
    ten_vn: "Cà Phê Ủ Lạnh",
    album: "Thơ và giọng đọc  – nhạc không lời",
    playlist: "",
    trang_thai: "sap-mo",
    mo_ta: "Những vần thơ ủ thật lâu, nguyên vẹn và cổ điển như vị cafe rang mộc. Tự thân thơ đã có giai điệu rất riêng vốn dĩ.",
    gioi_thieu_album: "Những vần thơ ủ mình trong bóng tối thật lâu, để trở nên ngọt ngào, mượt mà, tĩnh tại. Một không gian dành riêng cho thơ đọc và nhạc nền không lời. Nơi ngôn từ đứng độc lập, mộc mạc, đắng đót, phô bày nỗi niềm của kẻ miết lòng vào con chữ, huyên thuyên.",
  },
];
