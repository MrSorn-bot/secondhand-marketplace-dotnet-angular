export interface Address {
  id: number;
  receiverName: string;
  phoneNumber: string;
  addressLine: string;
  subDistrict: string;
  district: string;
  province: string;
  postalCode: string;
  isDefault: boolean;
}

export interface ThaiAddress {
  province: string;
  district: string;    // อำเภอ/เขต
  subDistrict: string; // ตำบล/แขวง
  zipCode: string;     // รหัสไปรษณีย์
}
