import { venues, venuePath, type VenueDraft } from './venue-data';

// Addresses explicitly supplied in the owner's migration manuscript.
const ownerAddresses: Record<string,string> = {
  '/nha-trang/club/jisoo-club': '265 Nguyễn Thiện Thuật, Lộc Thọ, Nha Trang, Vietnam',
  '/nha-trang/barbershop/nhatrang-barber-2': '140 Bạch Đằng, Tân Lập, Nha Trang, Vietnam',
  '/nha-trang/barbershop/gangnam': '189 Nguyễn Thiện Thuật, Lộc Thọ, Nha Trang, Vietnam',
  '/nha-trang/adult-massage/cherry-spa': '60 Trần Phú, Nha Trang, Khánh Hòa 650000',
  '/nha-trang/adult-massage/now-spa': 'Lô 20 TT1 K98, Phước Hoà, Nha Trang, Vietnam',
  '/nha-trang/adult-massage/vitamin-spa': '172/10 Bạch Đằng, Nha Trang, Vietnam',
  '/nha-trang/adult-massage/cloud-nine': 'Astica Hotel 19층, 101 Hồng Bàng, Nha Trang, Vietnam',
  '/nha-trang/adult-massage/emperor-spa': 'Best Western Premier Marvella 30층, 102B Trần Phú, Nha Trang, Vietnam',
  '/nha-trang/adult-massage/tokyo-massage': '37 Yết Kiêu, Nha Trang, Vietnam',
  '/nha-trang/adult-massage/sakura-massage': '34 Hồng Bàng, Nha Trang, Vietnam',
  '/da-nang/adult-massage/on-spa': 'Roliva Hotel 3층, 13 Phạm Văn Đồng, Đà Nẵng, Vietnam',
  '/da-nang/adult-massage/su-sauna': '24 Lý Thánh Tông, An Hải, Đà Nẵng, Vietnam',
  '/da-nang/adult-massage/yojeong-spa': 'Lô9-H2, Phạm Văn Đồng, An Hải, Đà Nẵng, Vietnam',
  '/da-nang/adult-massage/apple-spa': '86 Phạm Văn Đồng, An Hải, Sơn Trà, Đà Nẵng, Vietnam',
  '/da-nang/adult-massage/sakura-massage': '99 Chính Hữu, An Hải, Sơn Trà, Đà Nẵng, Vietnam',
  '/da-nang/adult-massage/don-quixote-massage': '949 Ng. Quyền, An Hải Bắc, Sơn Trà, Đà Nẵng, Vietnam',
  '/da-nang/adult-massage/blue-dragon-massage': '6 Phạm Văn Đồng, An Hải, Sơn Trà, Đà Nẵng, Vietnam',
  '/da-nang/adult-massage/phong-thuy-spa': 'Bantique Hotel, 15 Phạm Văn Đồng, Đà Nẵng, Vietnam',
  '/da-nang/adult-massage/new-life-massage': '127 Nguyễn Xuân Khoát, An Hải, Sơn Trà, Đà Nẵng, Vietnam',
};

export function venueAddress(venue: VenueDraft): string | null {
  return ownerAddresses[venuePath(venue)] ?? venue.basics?.address ?? null;
}
export function locationForPath(path: string) {
  const venue = venues.find(item => venuePath(item) === path);
  return venue ? venueAddress(venue) : null;
}
