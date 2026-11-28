export type EventSession = {
  id: string;
  starts_at: string;
  ends_at: string | null;
  status: string;
  location_id?: string | null;
  location_name: string | null;
  location_address: string | null;
  google_maps_url: string | null;
  capacity: number | null;
  price: number;
  currency: string;
  access_type: string;
};

export type EventDetailData = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  style: string;
  image: string | null;
  organizer: string;
  isDemo: boolean;
  sessions: EventSession[];
};
