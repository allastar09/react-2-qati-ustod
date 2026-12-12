import { create } from 'zustand'

export const useBear = create((set) => ({
  dataBears: [
    {
        id: 1,
        surname: "Qurbonov",
        status: true,
    },
    {
        id: 2,
        surname: "Hasanov",
        status: false
    },
    {
        id: 3,
        surname: "ALimov",
        status: true,
    }
  ],
//   increasePopulation: () => set((state) => ({ dataBears: state.bears + 1 }))
}))