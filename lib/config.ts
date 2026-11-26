export const CONFIG = {
    API_BASE_URL:
        process.env.NEXT_PUBLIC_API_BASE_URL || "https://fullstack-system-hc24.onrender.com",
    CONTACT_EMAIL: "katkaito69@gmail.com",
    STORAGE_KEYS: {
        ACCESS_TOKEN: "accessToken",
        REFRESH_TOKEN: "refreshToken",
    },
    ROUTES: {
        HOME: "/home",
        LOGIN: "/login",
        REGISTER: "/register",
        DASHBOARD: "/dashboard",
        ROOMS: "/rooms",
        ROOM_TYPES: "/dashboard/room-types",
        GUESTS: "/dashboard/guests",
        OPERATIONS: "/dashboard/booking-payments",
    },
    ENDPOINTS: {
        LOGIN: "/auth/login",
        REGISTER: "/auth/register",
        POSITIONS: "/positions",
        ROOMS: "/rooms",
        ROOM_TYPES: "/room_types",
        GUESTS: "/guests",
        BOOKINGS: "/bookings",
        PAYMENTS: "/payments",
    },
} as const;