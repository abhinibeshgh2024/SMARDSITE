/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CustomFields {
  name: string;
  profession: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  linkedin: string;
  instagram: string;
  twitter: string;
  companyName: string;
}

export type CardMaterial = 'matte_black' | 'brushed_steel' | 'walnut_wood' | 'frosted_acrylic' | 'eco_bamboo';

export type CardTechnology = 'nfc' | 'qr' | 'both';

export interface CardTemplate {
  id: string;
  name: string;
  description: string;
  bgType: 'color' | 'gradient' | 'pattern' | 'mesh';
  bgColor: string;
  textColor: string;
  accentColor: string;
  fontFamily: string;
  cardStyle: {
    fontFamily: string;
    background: string;
    color: string;
  };
}

export interface CardCustomization {
  templateId: string;
  material: CardMaterial;
  technology: CardTechnology;
  fields: CustomFields;
  logoUrl?: string;
  logoShape?: 'circle' | 'square' | 'none';
  logoType?: 'abbreviation' | 'image';
  customColor?: string;
  qrValue?: string;
}

export interface OrderItem {
  id: string;
  customization: CardCustomization;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  shippingAddress: string;
  city: string;
  zipCode: string;
  country: string;
}

export interface CardOrder {
  id: string;
  orderNumber: string;
  customer: CustomerDetails;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  tax: number;
  shipping: number;
  total: number;
  createdAt: string;
  isInvoiced: boolean;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface AdminSession {
  isAdmin: boolean;
  adminEmail: string;
}
