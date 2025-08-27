'use server'

import { updateCoffeeStore } from "@/lib/airtable";

export type VoteState = {
  id: string;
  voting: number;
};

export const upvoteAction = async (prev: VoteState) => {
    const { id, voting } = prev;

    try {
        const data = await updateCoffeeStore(id);
        const newVoting = data && data.length > 0 ? data[0].voting : voting;
        console.log({ data });

        return { id, voting: newVoting };
    } catch (error) {
        console.error("Error in upvoteAction:", error);
        return { id, voting }; 
    }
};

