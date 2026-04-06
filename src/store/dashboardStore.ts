import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Transaction, Role, TransactionCategory } from "@/types";
import { mockTransactions } from "@/lib/mockData";

interface DashboardStore {
  // Data
  transactions: Transaction[];
  // Role
  role: Role;
  setRole: (role: Role) => void;
  // Search & Filters
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: TransactionCategory | "All";
  setSelectedCategory: (cat: TransactionCategory | "All") => void;
  // Pagination
  currentPage: number;
  setCurrentPage: (page: number) => void;
  itemsPerPage: number;
  // User Profile
  user: {
    name: string;
    email: string;
    phone: string;
    avatar: string;
    avatarInitials: string;
  };
  setUser: (user: Partial<DashboardStore["user"]>) => void;
  // Modals
  showAddModal: boolean;
  setShowAddModal: (show: boolean) => void;
  showDeleteId: string | null;
  setShowDeleteId: (id: string | null) => void;
  // Loading
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  // CRUD
  addTransaction: (tx: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  // Derived
  getFilteredTransactions: () => Transaction[];
}

export const useDashboardStore = create<DashboardStore>()(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      user: {
        name: "",
        email: "",
        phone: "",
        avatar: "",
        avatarInitials: "U",
      },
      setUser: (userData) => set((state) => ({ 
        user: { ...state.user, ...userData } 
      })),
      role: "admin",
      setRole: (role) => set({ role }),
      searchQuery: "",
      setSearchQuery: (searchQuery) => set({ searchQuery, currentPage: 1 }),
      selectedCategory: "All",
      setSelectedCategory: (selectedCategory) => set({ selectedCategory, currentPage: 1 }),
      currentPage: 1,
      setCurrentPage: (currentPage) => set({ currentPage }),
      itemsPerPage: 10,
      showAddModal: false,
      setShowAddModal: (showAddModal) => set({ showAddModal }),
      showDeleteId: null,
      setShowDeleteId: (showDeleteId) => set({ showDeleteId }),
      isLoading: false,
      setIsLoading: (isLoading) => set({ isLoading }),

      addTransaction: (tx) => {
        const newTx: Transaction = { ...tx, id: Date.now().toString() };
        set((state) => ({ transactions: [newTx, ...state.transactions] }));
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        }));
      },

      getFilteredTransactions: () => {
        const { transactions, searchQuery, selectedCategory } = get();
        return transactions.filter((tx) => {
          const matchSearch =
            tx.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tx.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tx.description.toLowerCase().includes(searchQuery.toLowerCase());
          const matchCategory =
            selectedCategory === "All" || tx.category === selectedCategory;
          return matchSearch && matchCategory;
        });
      },
    }),
    {
      name: "zorvyn-finance-storage", // local storage key
      storage: createJSONStorage(() => localStorage),
      // only persist user data and role so mockTransactions don't get stuck in staleness
      partialize: (state) => ({ 
        user: state.user,
        role: state.role,
      }),
    }
  )
);
