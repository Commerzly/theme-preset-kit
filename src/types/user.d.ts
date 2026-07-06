// types/user.d.ts - User module types
import { AddressItem, AddressRequestBody, OrderItem, User } from './api-types';

// Extended user profile interface
export interface UserProfile extends User {
  firstName?: string;
  lastName?: string;
  points?: number;
  totalOrders?: number;
  totalSpent?: number;
}

// User profile update request
export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  gender?: string;
}

// Change password request
export interface ChangePasswordRequest {
  oldPassword: string;
  password: string;
  confirmPassword: string;
}

// User dashboard stats
export interface UserDashboardStats {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  totalSpent: number;
  rewardPoints: number;
  wishlistCount: number;
  cartCount: number;
}

// User order list params
export interface UserOrderParams {
  currentPage?: number;
  perPage?: number;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
}

// User order list response
export interface UserOrderListResponse {
  data: OrderItem[];
  totalResult: number;
  currentPage: number;
  perPage: number;
  totalPages: number;
}

// User address list response  
export interface UserAddressListResponse {
  data: AddressItem[];
  totalResult: number;
  currentPage: number;
  perPage: number;
  totalPages: number;
}

// User review interface
export interface UserReview {
  id: number;
  productId: number;
  productName: string;
  productImage: string;
  productSlug: string;
  rating: number;
  comment: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

// User review list response
export interface UserReviewListResponse {
  data: UserReview[];
  totalResult: number;
  currentPage: number;
  perPage: number;
  totalPages: number;
}

// User reward point transaction
export interface RewardPointTransaction {
  id: number;
  type: 'earned' | 'redeemed' | 'expired';
  points: number;
  description: string;
  orderId?: number;
  createdAt: Date;
}

// User reward points response
export interface UserRewardPointsResponse {
  totalPoints: number;
  availablePoints: number;
  usedPoints: number;
  expiredPoints: number;
  transactions: RewardPointTransaction[];
}

// User navigation item
export interface UserNavItem {
  id: string;
  title: string;
  icon?: string;
  href: string;
  count?: number;
  active?: boolean;
}

// User page props interfaces
export interface UserDashboardProps {
  user: UserProfile | null;
  stats: UserDashboardStats;
  recentOrders: OrderItem[];
  loading: boolean;
  error: string | null;
}

export interface UserProfileProps {
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
  onUpdateProfile: (data: UpdateProfileRequest) => Promise<void>;
  onChangePassword: (data: ChangePasswordRequest) => Promise<void>;
  onUploadAvatar: (file: File) => Promise<void>;
}

export interface UserOrdersProps {
  orders: OrderItem[];
  loading: boolean;
  error: string | null;
  totalResults: number;
  currentPage: number;
  totalPages: number;
  hasMore: boolean;
  activeStatus: string;
  cancellingOrderId?: string | null;
  onLoadMore: () => void;
  onStatusChange: (status: string) => void;
  onOrderClick: (orderId: string) => void;
  onCancelOrder?: (orderNumber: string) => void;
}

export interface UserAddressProps {
  addresses: AddressItem[];
  loading: boolean;
  error: string | null;
  onAddAddress: (address: Omit<AddressRequestBody, 'id'>) => Promise<void>;
  onUpdateAddress: (id: number, address: Partial<AddressRequestBody>) => Promise<void>;
  onDeleteAddress: (id: number) => Promise<void>;
  onSetDefaultAddress: (id: number) => Promise<void>;
}

export interface UserReviewsProps {
  reviews: UserReview[];
  loading: boolean;
  error: string | null;
  totalResults: number;
  currentPage: number;
  totalPages: number;
  onLoadMore?: () => void;
  onProductClick: (slug: string) => void;
}

export interface UserRewardPointsProps {
  rewardData: UserRewardPointsResponse | null;
  loading: boolean;
  error: string | null;
  onRedeemPoints?: (points: number) => Promise<void>;
}

// Container props
export interface UserContainerProps {
  children: (props: {
    user: UserProfile | null;
    stats: UserDashboardStats;
    recentOrders: OrderItem[];
    navItems: UserNavItem[];
    loading: boolean;
    error: string | null;
    onNavigate: (href: string) => void;
    onLogout: () => void;
  }) => React.ReactNode;
}

// User layout props
export interface UserLayoutProps {
  user: UserProfile | null;
  navItems: UserNavItem[];
  activeItem?: string;
  onNavigate: (href: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

// Settings
export interface UserPageSettings {
  showStats?: boolean;
  showRecentOrders?: boolean;
  showQuickActions?: boolean;
  itemsPerPage?: number;
  enableInfiniteScroll?: boolean;
}