import React from 'react';
import HeroMemberCard from './HeroMemberCard';
import { Link } from 'react-router-dom';
import { loans } from '../data/dummydata.js';
import LoanCard from './LoanCard.jsx';

const Hero = () => {
    const currentMemberId=1;
    const myLoans = loans.filter(loan => loan.memberId === currentMemberId);

  return (
    <div className="flex flex-col items-center justify-start min-h-screen px-4 py-8
                md:ml-64"> {/* add left margin for sidebar on desktop */}
  <div className="w-full max-w-4xl mt-20">
    {/* Hero Cards */}
    <div className="flex flex-wrap justify-evenly items-center gap-4">
      <HeroMemberCard title="Total Deposits" value="NPR 120,000"/>
      <HeroMemberCard title="Active Loans" value="1"/>
      <HeroMemberCard title="Total Borrowed" value="NPR 40,000"/>
    </div>

    {/* Active Loans Section */}
    <div className="bg-white rounded-lg shadow mb-6 mt-14">
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold text-center">My Active Loans</h2>
      </div>
      <div className="p-6">
        {loans.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No active loans</p>
        ) : (
          <div className="space-y-4">
            {myLoans.map(loan => (
              <LoanCard key={loan.id} loan={loan} />
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
</div>

  )
}

export default Hero;