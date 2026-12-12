const initialState = 10000; // Starting wallet balance

const amountReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'DEPOSIT':
      return state + action.payload;
    case 'WITHDRAW':
      return state >= action.payload ? state - action.payload : state;
    default:
      return state;
  }
};

export default amountReducer;