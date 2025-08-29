'use client';

import { useState } from "react";
import Image from "next/image";
import { upvoteAction } from "@/actions";

type PropTypes = {
    voting: number;
    id: string;
};

const Upvote = ({ voting, id } : PropTypes) => {
    const [voteCount, setVoteCount] = useState(voting);
    const [pending, setPending] = useState(false);

    const handleOnClick = async () => {
        setPending(true);
        const next = await upvoteAction({ id, voting: voteCount });
        setVoteCount(next.voting);
        setPending(false);
    };

    return (
        <>
            <div className="mb-6 flex">
                <Image 
                    src="/static/icons/star.svg"
                    width={24}
                    height={24}
                    alt="star icon"
                    style={{ width: "32px", height: "auto" }}
                />
                <p className="pl-2">{voteCount}</p>
            </div>

            <button 
                type='button' 
                disabled={pending}
                onClick={handleOnClick}
                style={{ width: '150px' }}
            >
                {pending 
                    ? <Image src={'/static/icons/loading-spinner.svg'} width='30' height='30' alt='loading spinner' style={{ margin: 'auto' }} />  
                    : 'Up vote!'
                }
            </button>
        </>
    );
};

export default Upvote;