export interface cashRegisterStatus {
  status: boolean;
  details: {
    open: {
      status: boolean;
      date: string;
    };
    close: {
      status: boolean;
      date: string | null;
    };
  };
  auth: {
    id: string;
  };
  cash_register_id: string;
}

export interface cashRegisterStatusEntity extends cashRegisterStatus {
  id: string;
  ref: string;
}
