
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { CiLogout } from 'react-icons/ci';
import { LuUserCheck, LuUserPlus, LuUsers } from 'react-icons/lu';
import { AiOutlineClose } from 'react-icons/ai';
import { useContext } from 'react';
import { appContext } from '../../../context/AppContext';
import { logoutAdmin } from '../../../services/adminServices';
import { Notify } from 'notiflix';
import { BiBriefcase, BiGridAlt, BiWallet } from 'react-icons/bi';
import { BsDatabaseGear } from 'react-icons/bs';
import {GiReceiveMoney} from 'react-icons/gi'
import AspiroIcon from '/aspiro-icon.png'

const checkPresentPath = (path: string) => {
  return window.location.pathname.includes(path)
}


export default function Sidebar(){
  const {setAdminSidebarOpen, windowSize} = useContext(appContext)

  const dispatcher = useDispatch()
  const navigate = useNavigate()

 async function adminLogout(){
  Swal.fire({
    icon:'warning',
    title:'Logout?',
    text:'Are you sure to logout',
    showConfirmButton:true,
    confirmButtonText:'Logout',
    showCancelButton:true
  }).then(async (result) => {
    if(result?.isConfirmed){
      try {
        await logoutAdmin(dispatcher, navigate)

      } catch (error: unknown) {
        Notify.failure(error instanceof Error ? error.message : 'Can not logout right now, please try again after some time', {timeout: 3000})
      }
    }else{
      return
    }
  })
 }

  return (
    <>
      <div className="w-64 flex !opacity-100 flex-col border-r border-slate-200 !bg-white h-screen">
        <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-4">
          <img className='w-8' src={AspiroIcon} alt="" />
          <p className="text-base font-semibold tracking-tight text-blue-600">Aspiro Admin</p>
          {windowSize.width < 768 && (
            <button
              onClick={() => setAdminSidebarOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <AiOutlineClose size={18} />
            </button>
          )}
        </div>
        <div className="!p-5 flex-1">
          <ul className="flex flex-col">
            <li
              className={`group ${checkPresentPath('dashboard') ? 'rounded-r-lg rounded-l-none border-l-2 border-blue-600 bg-blue-50/80 font-medium text-blue-700' : 'rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900'} text-sm !p-0 transition-colors`}
            >
              <Link to="/admin/dashboard" className="flex items-center gap-3 px-3 py-2">
                <BiGridAlt
                  size={20}
                  className={`shrink-0 transition-colors ${checkPresentPath('dashboard') ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'}`}
                />
                <p className="truncate group-hover:font-medium">Dashboard</p>
              </Link>
            </li>
            <li
              className={`group ${checkPresentPath('users') ? 'rounded-r-lg rounded-l-none border-l-2 border-blue-600 bg-blue-50/80 font-medium text-blue-700' : 'rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900'} text-sm !p-0 transition-colors`}
            >
              <Link to="/admin/users" className="flex items-center gap-3 px-3 py-2">
                <LuUsers
                  size={20}
                  className={`shrink-0 transition-colors ${checkPresentPath('users') ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'}`}
                />
                <p className="truncate group-hover:font-medium">Users</p>
              </Link>
            </li>
            <li
              className={`group ${checkPresentPath('applications') ? 'rounded-r-lg rounded-l-none border-l-2 border-blue-600 bg-blue-50/80 font-medium text-blue-700' : 'rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900'} text-sm !p-0 transition-colors`}
            >
              <Link
                to="/admin/recruiter/applications"
                className="flex items-center gap-3 px-3 py-2"
              >
                <LuUserPlus
                  size={20}
                  className={`shrink-0 transition-colors ${checkPresentPath('applications') ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'}`}
                />
                <p className="truncate group-hover:font-medium">Applications</p>
              </Link>
            </li>
            <li
              className={`group ${checkPresentPath('recruiters') ? 'rounded-r-lg rounded-l-none border-l-2 border-blue-600 bg-blue-50/80 font-medium text-blue-700' : 'rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900'} text-sm !p-0 transition-colors`}
            >
              <Link to="/admin/recruiters" className="flex items-center gap-3 px-3 py-2">
                <LuUserCheck
                  size={20}
                  className={`shrink-0 transition-colors ${checkPresentPath('recruiters') ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'}`}
                />
                <p className="truncate group-hover:font-medium">Recruiters</p>
              </Link>
            </li>

            <li
              className={`group ${checkPresentPath('jobs') ? 'rounded-r-lg rounded-l-none border-l-2 border-blue-600 bg-blue-50/80 font-medium text-blue-700' : 'rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900'} text-sm !p-0 transition-colors`}
            >
              <Link to="/admin/jobs" className="flex items-center gap-3 px-3 py-2">
                <BiBriefcase
                  size={20}
                  className={`shrink-0 transition-colors ${checkPresentPath('jobs') ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'}`}
                />
                <p className="truncate group-hover:font-medium">Jobs</p>
              </Link>
            </li>
            <li
              className={`group ${checkPresentPath('subscriptions') ? 'rounded-r-lg rounded-l-none border-l-2 border-blue-600 bg-blue-50/80 font-medium text-blue-700' : 'rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900'} text-sm !p-0 transition-colors`}
            >
              <Link to="/admin/subscription/palns" className="flex items-center gap-3 px-3 py-2">
                <BiWallet
                  size={20}
                  className={`shrink-0 transition-colors ${checkPresentPath('subscriptions') ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'}`}
                />
                <p className="truncate group-hover:font-medium">Subscriptions</p>
              </Link>
            </li>
            <li
              className={`group ${checkPresentPath('config') ? 'rounded-r-lg rounded-l-none border-l-2 border-blue-600 bg-blue-50/80 font-medium text-blue-700' : 'rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900'} text-sm !p-0 transition-colors`}
            >
              <Link to="/admin/config" className="flex items-center gap-3 px-3 py-2">
                <BsDatabaseGear
                  size={20}
                  className={`shrink-0 transition-colors ${checkPresentPath('config') ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'}`}
                />
                <p className="truncate group-hover:font-medium">App Config</p>
              </Link>
            </li>
            <div>
              <li
                className={`group ${checkPresentPath('analytics') ? 'rounded-r-lg rounded-l-none border-l-2 border-blue-600 bg-blue-50/80 font-medium text-blue-700' : 'rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900'} text-sm !p-0 transition-colors`}
              >
                <Link to="/admin/analytics/overview" className="flex items-center gap-3 px-3 py-2">
                  <GiReceiveMoney
                    size={20}
                    className={`shrink-0 transition-colors ${checkPresentPath('analytics') ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'}`}
                  />
                  <p className="truncate group-hover:font-medium">Analytics & Revenue</p>
                </Link>
              </li>

              {checkPresentPath('analytics') && (
                <ul className="space-y-1 ms-10 my-2 transition-all duration-300">
                  <li
                    className={`group ${checkPresentPath('analytics/overview') ? 'rounded-r-lg rounded-l-none border-l-2 border-blue-600 bg-blue-50/80 font-medium text-blue-700' : 'rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900'} text-xs !p-0 transition-colors`}
                  >
                    <Link to="analytics/overview" className="flex items-center gap-3 px-3 py-2">
                      {/* <BiGridAlt
                        size={16}
                        className={`shrink-0 transition-colors ${checkPresentPath('analytics/overview') ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'}`}
                      /> */}
                      <p className="truncate group-hover:font-medium">Overview</p>
                    </Link>
                  </li>
                  <li
                    className={`group ${checkPresentPath('analytics/failed-payments') ? 'rounded-r-lg rounded-l-none border-l-2 border-blue-600 bg-blue-50/80 font-medium text-blue-700' : 'rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900'} text-xs !p-0 transition-colors`}
                  >
                    <Link
                      to="analytics/failed-payments"
                      className="flex items-center gap-3 px-3 py-2"
                    >
                      {/* <BiGridAlt
                        size={16}
                        className={`shrink-0 transition-colors ${checkPresentPath('analytics/failed-payments') ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'}`}
                      /> */}
                      <p className="truncate group-hover:font-medium">Failed Payments</p>
                    </Link>
                  </li>
                  {/* <li
                    className={`text-sm text-blue-700 hover:bg-blue-100 ps-2 py-1 ${checkPresentPath('analytics/overview') ? 'bg-blue-100' : 'bg-white'}`}
                  >
                    <Link to={'analytics/overview'}>Overview</Link>
                  </li> */}
                  {/* <li className={`text-sm text-blue-700 hover:bg-blue-100 ps-2 py-1 ${checkPresentPath('analytics/failed-payments') ? "bg-blue-100" : "bg-white"}`}>
                    <Link to={'analytics/failed-payments'}>Failed Payments</Link>
                  </li>
                  <li className={`text-sm text-blue-700 hover:bg-blue-100 ps-2 py-1 ${checkPresentPath('analytics/refunds') ? "bg-blue-100" : "bg-white"}`}>
                    <Link to={'analytics/refunds'}>Refunds</Link>
                  </li> */}
                </ul>
              )}
            </div>
          </ul>
        </div>
        <div className="!p-5 border-t border-gray-300">
          <button
            onClick={adminLogout}
            className="group text-slate-500 hover:text-rose-600 transition-colors font-medium flex items-center gap-2"
          >
            <CiLogout className="text-slate-500 group-hover:text-rose-600 transition-colors" />
            <p className="!m-0">Logout</p>
          </button>
        </div>
      </div>
    </>
  );
};


// flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-rose-600 transition-colors