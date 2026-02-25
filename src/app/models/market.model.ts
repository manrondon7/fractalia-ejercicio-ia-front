export interface Item {
  id: string;
  name: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  current_price: number;
  average_price: number;
  price_drop_percentage: number;
}

export interface ItemHistory {
  item_id: string;
  item_name: string;
  labels: string[];
  prices: number[];
}

export interface MarketAlert {
  id: string;
  name: string;
  drop_percentage: number;
}

export interface MarketAlertsResponse {
  alert_count: number;
  threshold: string;
  alerts: MarketAlert[];
}

export interface ItemsResponse {
  items: Item[];
}
