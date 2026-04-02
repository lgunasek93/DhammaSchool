import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Users, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PortalSelection: React.FC = () => {
  const roles = [
    {
      title: 'Teacher',
      description: 'Manage lessons, upload worksheets, and send announcements to your class.',
      icon: GraduationCap,
      path: '/teacher',
      color: 'bg-primary',
      textColor: 'text-on-primary'
    },
    {
      title: 'Parent',
      description: 'Track your children\'s progress, access resources, and stay updated with school events.',
      icon: Users,
      path: '/parent',
      color: 'bg-secondary',
      textColor: 'text-on-secondary'
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="max-w-4xl w-full text-center mb-12">
        <Link to="/" className="inline-block mb-8">
          <img 
            alt="Logo" 
            className="h-16 w-auto mx-auto mb-4" 
            src="https://lh3.googleusercontent.com/aida/ADBb0uhVg66fDwC-27F4YPuBINjTkNRs8aeR48OBZfyczTdiZVvgTgY_CnX0CPNdaZPbyMYtkZ8ChT4GIkmBTkxsJJ4ezuMWMaMw7qq7spTB131RfzkyvQIs3l0L4Xh42b2G6pZXtgZ_4dTqfm1SNwVr6DWow9iqcxCS41f3Ql4sR_Nu3dD94ihC-R_7UGHFr3TQPdL16rM8sCiWRL9sQZSfRwwmWFJDUekpo4NN4NJCBfnmr-lHLsbNPZHXKexHcs5y7Si6DFqnkfrQqw"
          />
          <h1 className="font-headline text-3xl italic text-primary">AIBMC Dhamma School</h1>
        </Link>
        <h2 className="font-headline text-4xl text-on-surface mb-4">Choose Your Portal</h2>
        <p className="text-on-surface-variant max-w-lg mx-auto">Select your role to enter the digital sanctuary tailored for your journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
        {roles.map((role, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -8 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-outline-variant/10 flex flex-col items-center text-center group"
          >
            <div className={`w-20 h-20 ${role.color} ${role.textColor} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
              <role.icon className="w-10 h-10" />
            </div>
            <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">{role.title}</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-8 flex-1">{role.description}</p>
            <Link 
              to={role.path}
              className={`w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all ${role.color} ${role.textColor} hover:opacity-90`}
            >
              Enter Portal
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-xs text-on-surface-variant font-label uppercase tracking-widest">
          May all beings find the path to enlightenment
        </p>
      </div>
    </div>
  );
};

export default PortalSelection;
