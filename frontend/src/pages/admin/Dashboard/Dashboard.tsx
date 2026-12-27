import {FaBriefcase} from 'react-icons/fa'
import { useEffect, useState } from 'react'
import { LuUsers } from 'react-icons/lu';
import { MdVerified } from 'react-icons/md'
import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from 'recharts'
import { adminLoadDashboardChartData, adminLoadDashboardOverview } from '../../../services/adminServices';
import { AdminDashboardChartData, AdminDashboardOverviewData } from '../../../types/entityTypes';
import handleApiError from '../../../services/util/handleAPIError';

interface DashboardOverviewDataResponse {
  success: boolean;
  message: string;
  result: AdminDashboardOverviewData
}

interface DashboardChartDataResponse {
  success: string;
  message: string;
  result: AdminDashboardChartData[]
}

function formatChartDate(date: string, range: string){
  const value = new Date(date)

  switch(range){
    case 'day':
      return value.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric'
      })
    case 'month':
      return value.toLocaleDateString('en-US', {
        month: 'long',
        timeZone: 'UTC'
      })
    case 'year':
      return value.getFullYear().toString()
    default: 
      return ''
  }
}

const Dashboard = () => {

  const [totalActiveUsers, setTotalActiveUsers] = useState<number>(0)
  const [newJobPosting, setNewJobPosting] = useState<number>(0)
  const [pendingVerification, setPendingVerification] = useState<number>(0)

  const [selectedRange, setSelectedRange] = useState<string>('day')
  const [chartData, setChartData] = useState<AdminDashboardChartData[]>([])

  useEffect(() => {
    async function fetchDashboardOverviewData(){
      try {
        const data: DashboardOverviewDataResponse = await adminLoadDashboardOverview()
        if(data.success){
          setTotalActiveUsers(data.result.overview.totalActiveUsers)
          setNewJobPosting(data.result.overview.newJobs)
          setPendingVerification(data.result.overview.pendingVerification)
        }
      } catch (error) {
        console.log('overview error', error)
        handleApiError(error, 'Error occured while loading dashboard overview')
      }
    }
    
    fetchDashboardOverviewData()
  }, [])

  useEffect(() => {
    async function fetchChartData(){
      try {
        const result: DashboardChartDataResponse = await adminLoadDashboardChartData(selectedRange, false)
        console.log('Chart result = ', result)
        if(result.success){
          setChartData(result.result)
        }
      } catch (error) {
        handleApiError(error, 'Error occured while loading charts')
      }
    }

    fetchChartData()

  }, [selectedRange])

  return (
    <div className="px-6 !py-6">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Dashboard Overview</h1>
      <p className="mt-1 text-sm text-slate-500">
        Welcome back! here is what happening in your application today
      </p>
      <section className="mt-5">
        <div className="grid grid-cols-12 w-full gap-5">
          <div className="col-span-12">
            <div className="grid w-full grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
              <div className="!p-5 bg-white rounded-xl border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <div className="flex justify-between">
                  <div>
                    <p className="text-gray-500 my-2 text-xs">Total active users</p>
                    <p className="text-2xl font-semibold my-1 tracking-tight tabular-nums text-slate-900">
                      {totalActiveUsers}
                    </p>
                  </div>
                  <div
                    className={`bg-blue-100 w-12 h-12 rounded-md flex items-center justify-center`}
                  >
                    <LuUsers />
                  </div>
                </div>
                <div>
                </div>
              </div>

              <div className="!p-5 bg-white rounded-xl border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <div className="flex justify-between">
                  <div>
                    <p className="text-gray-500 my-2 text-xs">New job postings</p>
                    <p className="text-2xl font-semibold my-1 tracking-tight tabular-nums text-slate-900">
                      {newJobPosting}
                    </p>
                  </div>
                  <div
                    className={`bg-blue-100 w-12 h-12 rounded-md flex items-center justify-center`}
                  >
                    <FaBriefcase />
                  </div>
                </div>
                <div>
                </div>
              </div>

              <div className="!p-5 bg-white rounded-xl border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                <div className="flex justify-between">
                  <div>
                    <p className="text-gray-500 my-2 text-xs">Pending Verifications</p>
                    <p className="text-2xl font-semibold my-1 tracking-tight tabular-nums text-slate-900">
                      {pendingVerification}
                    </p>
                  </div>
                  <div
                    className={`bg-blue-100 w-12 h-12 rounded-md flex items-center justify-center`}
                  >
                    <MdVerified />
                  </div>
                </div>
                <div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-10 mt-5">
          {/* Chart */}
          <div className="col-span-12 lg:col-span-8">
            <div className="lg:col-span-8 p-5 bg-white rounded-xl border border-slate-200/90 overflow-hidden">
              <div className="flex justify-between">
                <div>
                  <h2 className="text-sm font-medium text-slate-900">User Engagement</h2>
                  {selectedRange === 'day' && (
                    <p className="mt-0.5 text-xs text-slate-400">
                      Active users for the past 7 days
                    </p>
                  )}
                  {selectedRange === 'month' && (
                    <p className="mt-0.5 text-xs text-slate-400">
                      Active users for the past 7 months
                    </p>
                  )}
                  {selectedRange === 'year' && (
                    <p className="mt-0.5 text-xs text-slate-400">
                      Active users for the past 7 years
                    </p>
                  )}
                </div>
                <div>
                  <select
                    className="text-sm font-medium border border-slate-200 rounded-md text-slate-500 outline-none !px-3 !py-2"
                    onChange={(e) => setSelectedRange(e.target.value)}
                    name=""
                    id=""
                  >
                    <option value="day">Days</option>
                    <option value="month">Months</option>
                    <option value="year">Year</option>
                  </select>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData} margin={{ top: 20, left: 20, right: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="4 4" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickFormatter={(value) => formatChartDate(value, selectedRange)}
                    tick={{
                      fill: '#6b7280',
                      fontSize: 12,
                      fontWeight: 400,
                      textAnchor: 'middle',
                    }}
                    interval={0}
                    padding={{ left: 15, right: 35 }}
                    tickMargin={8}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis tick={{ fill: '#6b7280' }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="col-span-12 max-h-[700px] overflow-y-auto relative lg:col-span-4 bg-white p-5 rounded-md border border-gray-300">
            <div className="flex justify-between bg-white items-start sticky top-0 left-0 w-full">
              <div>
                <h2 className="text-sm font-medium text-slate-900">Live feed activity</h2>
                <p className="mt-0.5 text-xs text-slate-400">Recent platform activity</p>
              </div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
            <div className="mt-5 grid grid-cols-1">
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;