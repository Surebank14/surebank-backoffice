import React, { useState,useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { fetchBranchRequest } from "../redux/slices/branchSlice";
import { Link } from "react-router-dom"; // Import Link from react-router-dom
import { FaEye } from "react-icons/fa";


import {
  fetchDSContributionRequest,
  fetchSBContributionRequest,
  fetchFDContributionRequest,
  fetchFDInterestIncomeRequest,
  fetchFDInterestExpenseRequest,
  fetcTotalSBandDSRequest,
  fetchDSDailyContributionRequest,
  fetchFDDailyContributionRequest,
  fetchSBDailyContributionRequest,
  fetchTotalSBandDSDailyRequest,
  fetchDSWithdrawalRequest,
  fetchDSpackageRequest,
  fetchSBpackageRequest,
  fetchFDpackageRequest,
  fetchPackageRequest,
  fetchDSincomeRequest,
  fetchFDincomeRequest,
  fetchSBincomeRequest,
  fetchTotalincomeRequest,
  fetchTotalExpenditureRequest,
  fetchFirstLoginBonusExpenseRequest,
  fetchTransactionBonusExpenseRequest,
  fetchTotalProfitRequest,
  fetchAvailablaBalanceRequest,
  fetchEcommerceIncomeRequest,
  fetchEcommerceDepositRequest,
  fetchEcommerceDepositReportRequest,
  fetchEcommerceDSDepositRequest,
  fetchEcommerceDSDepositReportRequest,
  fetchFWWithdrawalRequest,
  fetchFWWithdrawalReportRequest,
  fetchDSWithdrawalReportRequest
} from '../redux/slices/dashboardSlice'
import Loader from "./Loader";
import Select2 from "./Select2";
import EcommerceDepositDetailsModal from "./EcommerceDepositDetailsModal";
import BonusExpenseDetailsModal from "./BonusExpenseDetailsModal";
import NonPayingCustomersModal from "./NonPayingCustomersModal";
import SBWalletBalanceCard from "./SBWalletBalanceCard";
import DashboardDateRangeFields from "./DashboardDateRangeFields";
import BackofficeProductDeliveryCards from "./BackofficeProductDeliveryCards";
import { url } from "../redux/sagas/url";

const getDateRangeValue = (dateRanges, key) =>
  dateRanges[key] || { startDate: "", endDate: "" };

const getSBPackageCount = (value) => (
  value && typeof value === "object" ? Number(value.count || 0) : Number(value || 0)
);

const getSBPackageInsufficientCount = (value) => (
  value && typeof value === "object" ? Number(value.insufficientBalanceCount || 0) : 0
);



const Dashboard = () => {
    const staffRole = useSelector(state => state.login.staff?.role) || localStorage.getItem("staffRole");
    const dispatch = useDispatch();
    const { branches } = useSelector((state) => state.branch);
      // Exclude "Head office"
  const branchOptions = branches
  .filter((branch) => branch.name !== "Head office")
  .map((branch) => ({ label: branch.name, value: branch._id }));
    const [dateRanges, setDateRanges] = useState({});
    const [branchId, setBranchId] = useState("");
    const [branchId1, setBranchId1] = useState("");
    const [branchId2, setBranchId2] = useState("");
    const [branchId3, setBranchId3] = useState("");
    const [branchId4, setBranchId4] = useState("");
    const [branchId5, setBranchId5] = useState("");
    const [branchId6, setBranchId6] = useState("");
    const [branchId7, setBranchId7] = useState("");
    const [branchId8, setBranchId8] = useState("");
    const [branchId9, setBranchId9] = useState("");
    const [branchId10, setBranchId10] = useState("");
    const [branchId11, setBranchId11] = useState("");
    const [branchId12, setBranchId12] = useState("");
    const [branchId13, setBranchId13] = useState("");
    const [branchId14, setBranchId14] = useState("");
    const [branchId15, setBranchId15] = useState("");
    const [branchId16, setBranchId16] = useState("");
    const [branchId17, setBranchId17] = useState("");
    const [branchId18, setBranchId18] = useState("");
    const [branchId19, setBranchId19] = useState("");
    const [branchId20, setBranchId20] = useState("");
    const [branchId21, setBranchId21] = useState("");
    const [branchId22, setBranchId22] = useState("");
    const [branchId23, setBranchId23] = useState("");
    const [branchId24, setBranchId24] = useState("");
    const [branchId25, setBranchId25] = useState("");
    const [branchId26, setBranchId26] = useState("");
    const [branchId27, setBranchId27] = useState("");
    const [branchId28, setBranchId28] = useState("");
    const [branchId29, setBranchId29] = useState("");
    const [branchId30, setBranchId30] = useState("");
    const [isEcommerceDepositModalOpen, setIsEcommerceDepositModalOpen] = useState(false);
    const [isEcommerceDSDepositModalOpen, setIsEcommerceDSDepositModalOpen] = useState(false);
    const [isFWWithdrawalModalOpen, setIsFWWithdrawalModalOpen] = useState(false);
    const [isDSWithdrawalModalOpen, setIsDSWithdrawalModalOpen] = useState(false);
    const [isFirstLoginBonusModalOpen, setIsFirstLoginBonusModalOpen] = useState(false);
    const [isTransactionBonusModalOpen, setIsTransactionBonusModalOpen] = useState(false);
    const [isReferralIncentiveModalOpen, setIsReferralIncentiveModalOpen] = useState(false);
    const [bonusDetailsLoading, setBonusDetailsLoading] = useState(false);
    const [firstLoginBonusReport, setFirstLoginBonusReport] = useState([]);
    const [transactionBonusReport, setTransactionBonusReport] = useState([]);
    const [referralIncentiveExpense, setReferralIncentiveExpense] = useState(0);
    const [referralIncentiveReport, setReferralIncentiveReport] = useState([]);
    const [nonPayingPeriod, setNonPayingPeriod] = useState("14");
    const [nonPayingDSReport, setNonPayingDSReport] = useState({ count: 0, customers: [] });
    const [nonPayingSBReport, setNonPayingSBReport] = useState({ count: 0, customers: [] });
    const [nonPayingLoading, setNonPayingLoading] = useState(false);
    const [isNonPayingDSModalOpen, setIsNonPayingDSModalOpen] = useState(false);
    const [isNonPayingSBModalOpen, setIsNonPayingSBModalOpen] = useState(false);
    const [productActionCount, setProductActionCount] = useState(0);
    const {
      loading,
      dscontribution,
      sbcontribution,
      fdcontribution,
      fdinterestincome,
      fdinterestexpense,
      fdpackage,
      totalsbandds,
      dailyds,
      dailyfd,
      dailysb,
      totaldailysbandds,
      dswithdrawal,
      dspackage,
      sbpackage,
      packages,
      dsincome,
      sbincome,
      fdincome,
	      totalincome,
	      totalexpenditure,
	      firstLoginBonusExpense,
	      transactionBonusExpense,
	      profit,
      profitLoading,
      profitError,
      availablebalance,
      ecommerceIncome,
      ecommerceDeposit,
      ecommerceDSDeposit,
      ecommerceDepositReport,
      ecommerceDSDepositReport,
      dsWithdrawalReport,
      fwWithdrawal,
      fwWithdrawalReport
    } = useSelector((state)=>state.dashboard)
      const newdsContribution = dscontribution || 0
      const newsbContribution = sbcontribution || 0
      const newfdContribution = fdcontribution || 0
      const newtotalsbandds = totalsbandds || 0
      const newdailyds = dailyds || 0
      const newdailyfd = dailyfd || 0
      const newdailysb = dailysb || 0
      const newtotaldailysbandds = totaldailysbandds || 0
      const newdswithdrawal = dswithdrawal || 0
      const newdspackage = dspackage || 0
      const newsbpackage = getSBPackageCount(sbpackage)
      const newsbpackageinsufficient = getSBPackageInsufficientCount(sbpackage)
      const newfdpackage = fdpackage || 0
      const newpackages = packages || 0
      const newdsincome = dsincome || 0
      const newsbincome = sbincome || 0
      const newfdincome = fdincome || 0
      const newtotalincome = totalincome || 0
      const newtotalexpenditure = totalexpenditure || 0
      const newFirstLoginBonusExpense = firstLoginBonusExpense || 0
      const newTransactionBonusExpense = transactionBonusExpense || 0
      const newprofit = profit || 0
      const newinterestincome = fdinterestincome || 0
      const newinterestexpense = fdinterestexpense || 0
      const newAvailableBalance = availablebalance || 0
      const newEcommerceIncome = ecommerceIncome || 0
      const newEcommerceDeposit = ecommerceDeposit || 0
      const newEcommerceDSDeposit = ecommerceDSDeposit || 0
      const newFWWithdrawal = fwWithdrawal || 0

      const openEcommerceDepositModal = () => {
        const details24 = { branchId: branchId23, date: getDateRangeValue(dateRanges, "date23") };
        dispatch(fetchEcommerceDepositReportRequest({ details24 }));
        setIsEcommerceDepositModalOpen(true);
      };

      const openFWWithdrawalModal = () => {
        const details26 = { branchId: branchId24, date: getDateRangeValue(dateRanges, "date24") };
        dispatch(fetchFWWithdrawalReportRequest({ details26 }));
        setIsFWWithdrawalModalOpen(true);
      };

      const openEcommerceDSDepositModal = () => {
        const details29 = { branchId: branchId25, date: getDateRangeValue(dateRanges, "date25") };
        dispatch(fetchEcommerceDSDepositReportRequest({ details29 }));
        setIsEcommerceDSDepositModalOpen(true);
      };

      const openDSWithdrawalModal = () => {
        const details27 = { branchId: branchId6, date: getDateRangeValue(dateRanges, "date6") };
        dispatch(fetchDSWithdrawalReportRequest({ details27 }));
        setIsDSWithdrawalModalOpen(true);
      };

      const fetchBonusReport = async (endpoint, payload, setRows, openModal) => {
        setBonusDetailsLoading(true);
        openModal(true);
        try {
          const token = localStorage.getItem("authToken");
          const response = await axios.post(`${url}/api/admindashboard/${endpoint}`, payload, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setRows(response.data || []);
        } catch (error) {
          setRows([]);
        } finally {
          setBonusDetailsLoading(false);
        }
      };

      const openFirstLoginBonusModal = () => {
        fetchBonusReport(
          "firstloginbonusexpensereport",
          { branchId: branchId26, date: getDateRangeValue(dateRanges, "date26") },
          setFirstLoginBonusReport,
          setIsFirstLoginBonusModalOpen
        );
      };

      const openTransactionBonusModal = () => {
        fetchBonusReport(
          "transactionbonusexpensereport",
          { branchId: branchId27, date: getDateRangeValue(dateRanges, "date27") },
          setTransactionBonusReport,
          setIsTransactionBonusModalOpen
        );
      };

      const fetchReferralIncentiveExpense = async () => {
        try {
          const token = localStorage.getItem("authToken");
          const response = await axios.post(`${url}/api/admindashboard/referralincentiveexpense`, {
            branchId: branchId30,
            date: getDateRangeValue(dateRanges, "date30"),
          }, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setReferralIncentiveExpense(Number(response.data || 0));
        } catch (error) {
          setReferralIncentiveExpense(0);
        }
      };

      const openReferralIncentiveModal = () => {
        fetchBonusReport(
          "referralincentiveexpensereport",
          { branchId: branchId30, date: getDateRangeValue(dateRanges, "date30") },
          setReferralIncentiveReport,
          setIsReferralIncentiveModalOpen
        );
      };

      const fetchNonPayingCustomers = async () => {
        setNonPayingLoading(true);
        try {
          const token = localStorage.getItem("authToken");
          const [dsResponse, sbResponse] = await Promise.all([
            axios.post(`${url}/api/admindashboard/nonpayingds`, { period: nonPayingPeriod, branchId: branchId28 }, {
              headers: { Authorization: `Bearer ${token}` },
            }),
            axios.post(`${url}/api/admindashboard/nonpayingsb`, { period: nonPayingPeriod, branchId: branchId29 }, {
              headers: { Authorization: `Bearer ${token}` },
            }),
          ]);
          setNonPayingDSReport(dsResponse.data || { count: 0, customers: [] });
          setNonPayingSBReport(sbResponse.data || { count: 0, customers: [] });
        } catch (error) {
          setNonPayingDSReport({ count: 0, customers: [] });
          setNonPayingSBReport({ count: 0, customers: [] });
        } finally {
          setNonPayingLoading(false);
        }
      };



      useEffect(() => {
        dispatch(fetchBranchRequest());
      }, [dispatch]);

      useEffect(() => {
        const fetchProductActionCount = async () => {
          try {
            const token = localStorage.getItem("authToken");
            const response = await axios.get(`${url}/api/ecommerce/orders/product-action-requests`, {
              headers: { Authorization: `Bearer ${token}` },
            });
            setProductActionCount(Number(response.data?.total || 0));
          } catch (error) {
            setProductActionCount(0);
          }
        };

        fetchProductActionCount();
      }, []);

      useEffect(() => {
        fetchNonPayingCustomers();
      }, [nonPayingPeriod, branchId28, branchId29]);

      useEffect(() => {
        fetchReferralIncentiveExpense();
      }, [branchId30, dateRanges]);

      useEffect(() => {
        const details = { branchId: branchId, date: getDateRangeValue(dateRanges, "date") };
        const details1 = { branchId: branchId1, date: getDateRangeValue(dateRanges, "date1") };
        const details2 = { branchId: branchId2, date: getDateRangeValue(dateRanges, "date2") };
        const details3 = { branchId: branchId3, date: getDateRangeValue(dateRanges, "date3") };
        const details4 = { branchId: branchId4, date: getDateRangeValue(dateRanges, "date4") };
        const details5 = { branchId: branchId5, date: getDateRangeValue(dateRanges, "date5") };
        const details6 = { branchId: branchId6, date: getDateRangeValue(dateRanges, "date6") };
        const details7 = { branchId: branchId7, date: getDateRangeValue(dateRanges, "date7") };
        const details8 = { branchId: branchId8, date: getDateRangeValue(dateRanges, "date8") };
        const details9 = { branchId: branchId9, date: getDateRangeValue(dateRanges, "date9") };
        const details10 = { branchId: branchId10, date: getDateRangeValue(dateRanges, "date10") };
        const details11 = { branchId: branchId11, date: getDateRangeValue(dateRanges, "date11") };
        const details12 = { branchId: branchId12, date: getDateRangeValue(dateRanges, "date12") };
        const details13 = { branchId: branchId13, date: getDateRangeValue(dateRanges, "date13") };
        const details14 = { branchId: branchId14, date: getDateRangeValue(dateRanges, "date14") };
        const details15 = { branchId: branchId15, date: getDateRangeValue(dateRanges, "date15") };
        const details16 = { branchId: branchId16, date: getDateRangeValue(dateRanges, "date16") };
        const details17 = { branchId: branchId17, date: getDateRangeValue(dateRanges, "date17") };
        const details18 = { branchId: branchId18, date: getDateRangeValue(dateRanges, "date18") };
        const details19 = { branchId: branchId19, date: getDateRangeValue(dateRanges, "date19") };
        const details20 = { branchId: branchId20, date: getDateRangeValue(dateRanges, "date20") };
        const details21 = { branchId: branchId21, date: getDateRangeValue(dateRanges, "date21") };
        const details22 = { branchId: branchId22, date: getDateRangeValue(dateRanges, "date22") };
        const details23 = { branchId: branchId23, date: getDateRangeValue(dateRanges, "date23") };
        const details24 = { branchId: branchId23, date: getDateRangeValue(dateRanges, "date23") };
        const details25 = { branchId: branchId24, date: getDateRangeValue(dateRanges, "date24") };
	        const details28 = { branchId: branchId25, date: getDateRangeValue(dateRanges, "date25") };
	        const details29 = { branchId: branchId25, date: getDateRangeValue(dateRanges, "date25") };
	        const details30 = { branchId: branchId26, date: getDateRangeValue(dateRanges, "date26") };
	        const details31 = { branchId: branchId27, date: getDateRangeValue(dateRanges, "date27") };
        const data = {details}
        const data1 = {details1}
        const data2 = {details2}
        const data3 = {details3}
        const data4 = {details4}
        const data5 = {details5}
        const data6 = {details6}
        const data7 = {details7}
        const data8 = {details8}
        const data9 = {details9}
        const data10 = {details10}
        const data11 = {details11}
        const data12 = {details12}
        const data13 = {details13}
        const data14 = {details14}
        const data15 = {details15}
        const data16 = {details16}
        const data17 = {details17}
        const data18 = {details18}
        const data19 = {details19}
        const data20 = {details20}
        const data21 = {details21}
        const data22 = {details22}
        const data23 = {details23}
        const data24 = {details24}
        const data25 = {details25}
	        const data28 = {details28}
	        const data29 = {details29}
	        const data30 = {details30}
	        const data31 = {details31}

        dispatch(fetchDSContributionRequest(data));
        dispatch(fetchSBContributionRequest(data1));
        dispatch(fetcTotalSBandDSRequest(data2)); 
        dispatch(fetchDSDailyContributionRequest(data3)); 
        dispatch(fetchFDDailyContributionRequest(data19)); 
        dispatch(fetchSBDailyContributionRequest(data4)); 
        dispatch(fetchTotalSBandDSDailyRequest(data5)); 
        dispatch(fetchDSWithdrawalRequest(data6)); 
        dispatch(fetchDSpackageRequest(data7)); 
        dispatch(fetchSBpackageRequest(data8)); 
        dispatch(fetchPackageRequest(data9)); 
        dispatch(fetchDSincomeRequest(data10)); 
        dispatch(fetchFDincomeRequest(data20)); 
        dispatch(fetchAvailablaBalanceRequest(data21)); 
        dispatch(fetchSBincomeRequest(data11)); 
        dispatch(fetchTotalincomeRequest(data12)); 
        dispatch(fetchTotalExpenditureRequest(data13)); 
        dispatch(fetchTotalProfitRequest(data14)); 
        dispatch(fetchFDContributionRequest(data15));
        dispatch(fetchFDpackageRequest(data16));
        dispatch(fetchFDInterestIncomeRequest(data17));
        dispatch(fetchFDInterestExpenseRequest(data18));
        dispatch(fetchEcommerceIncomeRequest(data22));
        dispatch(fetchEcommerceDepositRequest(data23));
        dispatch(fetchEcommerceDepositReportRequest(data24));
        dispatch(fetchFWWithdrawalRequest(data25));
	        dispatch(fetchEcommerceDSDepositRequest(data28));
	        dispatch(fetchEcommerceDSDepositReportRequest(data29));
	        dispatch(fetchFirstLoginBonusExpenseRequest(data30));
	        dispatch(fetchTransactionBonusExpenseRequest(data31));

    }, [
      dispatch,
      dateRanges,
      branchId,
      branchId1,
      branchId2,
      branchId3,
      branchId4,
      branchId5,
      branchId6,
      branchId7,
      branchId8,
      branchId9,
      branchId10,
      branchId11,
      branchId12,
      branchId13,
      branchId14,
      branchId15,
      branchId16,
      branchId17,
      branchId18,
      branchId19,
      branchId20,
      branchId21,
      branchId22,
      branchId23,
	      branchId24,
	      branchId25,
	      branchId26,
	      branchId27,
	    ]);
    
  return (
<div className="p-3 sm:p-6">
  {loading && <Loader />}
  <h1 className="text-base sm:text-xl font-bold mb-4 mt-10 text-center">Admin Dashboard</h1>
  <div className="dashboard-card-grid-divider dashboard-card-grid-divider-admin grid grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-3">
      {/* Card 4 - Yellow */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-yellow-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-yellow-800">Total DS Daily Contribution</h3>
    <p className="text-[11px] sm:text-sm font-bold text-yellow-800">{newdailyds?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId3}
        onChange={(selectedId) => setBranchId3(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date3" dateRanges={dateRanges} setDateRanges={setDateRanges} />
    
    </form>
  </div>

  {/* Card 5 - Purple */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-purple-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-purple-800">Total SB Daily Contribution</h3>
    <p className="text-[11px] sm:text-sm font-bold text-purple-800">{newdailysb?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId4}
        onChange={(selectedId) => setBranchId4(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date4" dateRanges={dateRanges} setDateRanges={setDateRanges} />
    
    </form>
  </div>
  {/* Card 5 - Purple */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-purple-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-purple-800">Total FD Daily Contribution</h3>
    <p className="text-[11px] sm:text-sm font-bold text-purple-800">{newdailyfd?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId19}
        onChange={(selectedId) => setBranchId19(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date19" dateRanges={dateRanges} setDateRanges={setDateRanges} />
    
    </form>
  </div>
    {/* Card 6 - Indigo */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-indigo-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-indigo-800">Total Daily Contribution</h3>
    <p className="text-[11px] sm:text-sm font-bold text-indigo-800">{newtotaldailysbandds?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId5}
        onChange={(selectedId) => setBranchId5(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date5" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  
    </form>
  </div>
  {/* Card 1 - Blue */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-blue-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-blue-800">Free to Withdraw</h3>
    <p className="text-[11px] sm:text-sm font-bold text-blue-800">{newAvailableBalance?.toLocaleString('en-US')}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={[{ value: "", label: "All branches" }, ...branchOptions]}
        value={branchId21}
        onChange={(selectedId) => setBranchId21(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date21" dateRanges={dateRanges} setDateRanges={setDateRanges} />
   
    </form>
  </div>
  {staffRole === "Admin" && <SBWalletBalanceCard branchOptions={branchOptions} />}
  <div className="relative p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-rose-200">
    <button
      type="button"
      onClick={openFWWithdrawalModal}
      className="absolute top-2 right-2 text-rose-800 hover:text-rose-900"
      title="View FW withdrawal details"
    >
      <FaEye />
    </button>
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-rose-800">FW Withdrawal</h3>
    <p className="text-[11px] sm:text-sm font-bold text-rose-800">{newFWWithdrawal?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId24}
        onChange={(selectedId) => setBranchId24(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date24" dateRanges={dateRanges} setDateRanges={setDateRanges} />
    </form>
  </div>
   {/* Card 7 - Pink */}
  <div className="relative p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-pink-200">
    <button
      type="button"
      onClick={openDSWithdrawalModal}
      className="absolute top-2 right-2 text-pink-800 hover:text-pink-900"
      title="View DS withdrawal details"
    >
      <FaEye />
    </button>
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-pink-800">DS Withdrawal</h3>
    <p className="text-[11px] sm:text-sm font-bold text-pink-800">{newdswithdrawal?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId6}
        onChange={(selectedId) => setBranchId6(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date6" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  
    </form>
  </div>
    {/* Card 8 - Teal */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-teal-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-teal-800">DS Package</h3>
    <p className="text-[11px] sm:text-sm font-bold text-teal-800">{newdspackage?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId7}
        onChange={(selectedId) => setBranchId7(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date7" dateRanges={dateRanges} setDateRanges={setDateRanges} />

    </form>
  </div>

  {/* Card 9 - Orange */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-orange-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-orange-800">SB Package</h3>
    <p className="text-[11px] sm:text-sm font-bold text-orange-800">{newsbpackage?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId8}
        onChange={(selectedId) => setBranchId8(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date8" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  
    </form>
  </div>
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-amber-100">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-amber-800">SB Uncounted Items</h3>
    <p className="text-[11px] sm:text-sm font-bold text-amber-800">{newsbpackageinsufficient?.toLocaleString('en-US') || 0}</p>
  </div>
    {/* Card 16 - Fuchsia */}
    <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-fuchsia-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-fuchsia-800">FD Package</h3>
    <p className="text-[11px] sm:text-sm font-bold text-fuchsia-800">{ newfdpackage?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId16}
        onChange={(selectedId) => setBranchId16(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date16" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  
    </form>
  </div>
   {/* Card 10 - Cyan */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-cyan-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-cyan-800">Total Packages</h3>
    <p className="text-[11px] sm:text-sm font-bold text-cyan-800">{newpackages?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId9}
        onChange={(selectedId) => setBranchId9(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date9" dateRanges={dateRanges} setDateRanges={setDateRanges} />
 
    </form>
  </div>
  {/* Card 1 - Blue */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-blue-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-blue-800">Total DS Contribution</h3>
    <p className="text-[11px] sm:text-sm font-bold text-blue-800">{newdsContribution?.toLocaleString('en-US')}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId}
        onChange={(selectedId) => setBranchId(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date" dateRanges={dateRanges} setDateRanges={setDateRanges} />
   
    </form>
  </div>

  {/* Card 2 - Green */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-green-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-green-800">Total SB Contribution</h3>
    <p className="text-[11px] sm:text-sm font-bold text-green-800">{newsbContribution?.toLocaleString('en-US')}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId1}
        onChange={(selectedId) => setBranchId1(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date1" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  
    </form>
  </div>
    {/* Card 16 - Fuchsia */}
    <div className="relative p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-violet-200">
  <Link to="/fdreport" className="absolute top-2 right-2 text-lime-800 hover:text-lime-900">
    <i className="fas fa-file-alt text-sm sm:text-lg" title="View Transaction Statement"></i>
  </Link>
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-fuchsia-800">Total FD Contribution</h3>
    <p className="text-[11px] sm:text-sm font-bold text-fuchsia-800">{ newfdContribution?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId15}
        onChange={(selectedId) => setBranchId15(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date15" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  
    </form>
  </div>
   {/* Card 3 - Red */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-red-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-red-800">Total Contribution</h3>
    <p className="text-[11px] sm:text-sm font-bold text-red-800">{newtotalsbandds?.toLocaleString('en-US')}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId2}
        onChange={(selectedId) => setBranchId2(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date2" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  
    </form>
  </div>
  {/* Card 15 - Fuchsia */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-fuchsia-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-fuchsia-800">FD Interest Icome</h3>
    <p className="text-[11px] sm:text-sm font-bold text-fuchsia-800">{ newinterestincome?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId17}
        onChange={(selectedId) => setBranchId17(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date17" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  
    </form>
  </div>
  {/* Card 15 - Fuchsia */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-fuchsia-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-fuchsia-800">FD Interest Expense</h3>
    <p className="text-[11px] sm:text-sm font-bold text-fuchsia-800">{ newinterestexpense?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId18}
        onChange={(selectedId) => setBranchId18(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date18" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  
    </form>
  </div>

  {/* Card 11 - Amber */}
  <div className="relative p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-amber-200">
      {/* Transaction Statement Icon (Top-right Corner) */}
  <Link to="/dsincome" className="absolute top-2 right-2 text-lime-800 hover:text-lime-900">
    <i className="fas fa-file-alt text-sm sm:text-lg" title="View Transaction Statement"></i>
  </Link>
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-amber-800">DS Income</h3>
    <p className="text-[11px] sm:text-sm font-bold text-amber-800">{newdsincome?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId10}
        onChange={(selectedId) => setBranchId10(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date10" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  
    </form>
  </div>


{/* Card 12 - Lime */}
<div className="relative p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-lime-200">
  {/* Transaction Statement Icon (Top-right Corner) */}
  <Link to="/sbincome" className="absolute top-2 right-2 text-lime-800 hover:text-lime-900">
    <i className="fas fa-file-alt text-sm sm:text-lg" title="View Transaction Statement"></i>
  </Link>

  <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-lime-800">SB Income</h3>
  <p className="text-[11px] sm:text-sm font-bold text-lime-800">{newsbincome?.toLocaleString('en-US') || 0}</p>

  <form className="flex flex-col gap-1 mt-1">
    <Select2
      label="Branch"
      options={branchOptions}
      value={branchId11}
      onChange={(selectedId) => setBranchId11(selectedId)}
    />
    <DashboardDateRangeFields rangeKey="date11" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  </form>
</div>
{/* Card 12 - Lime */}
<div className="relative p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-lime-200">
  {/* Transaction Statement Icon (Top-right Corner) */}
  <Link to="/fdincome" className="absolute top-2 right-2 text-lime-800 hover:text-lime-900">
    <i className="fas fa-file-alt text-sm sm:text-lg" title="View Transaction Statement"></i>
  </Link>

  <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-lime-800">FD Income</h3>
  <p className="text-[11px] sm:text-sm font-bold text-lime-800">{newfdincome?.toLocaleString('en-US') || 0}</p>

  <form className="flex flex-col gap-1 mt-1">
    <Select2
      label="Branch"
      options={branchOptions}
      value={branchId20}
      onChange={(selectedId) => setBranchId20(selectedId)}
    />
    <DashboardDateRangeFields rangeKey="date20" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  </form>
</div>

  {/* Ecommerce Income Card */}
  <div className="relative p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-sky-200">
    <Link to="/ecommerce-income" className="absolute top-2 right-2 text-sky-800 hover:text-sky-900">
      <i className="fas fa-file-alt text-sm sm:text-lg" title="View Ecommerce Income Report"></i>
    </Link>
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-sky-800">Ecommerce Income</h3>
    <p className="text-[11px] sm:text-sm font-bold text-sky-800">{newEcommerceIncome?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId22}
        onChange={(selectedId) => setBranchId22(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date22" dateRanges={dateRanges} setDateRanges={setDateRanges} />
    </form>
  </div>

  <div className="relative p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-emerald-200">
    <button
      type="button"
      onClick={openEcommerceDepositModal}
      className="absolute right-3 top-3 text-emerald-800 hover:text-emerald-900"
      title="View ecommerce deposit details"
    >
      <FaEye className="text-sm sm:text-lg" />
    </button>
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-emerald-800">Ecommerce Deposit</h3>
    <p className="text-[11px] sm:text-sm font-bold text-emerald-800">{newEcommerceDeposit?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId23}
        onChange={(selectedId) => setBranchId23(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date23" dateRanges={dateRanges} setDateRanges={setDateRanges} />
    </form>
  </div>

  <div className="relative p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-orange-200">
    <button
      type="button"
      onClick={openEcommerceDSDepositModal}
      className="absolute right-3 top-3 text-orange-800 hover:text-orange-900"
      title="View customer DS deposit details"
    >
      <FaEye className="text-sm sm:text-lg" />
    </button>
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-orange-800">Customer DS Deposit</h3>
    <p className="text-[11px] sm:text-sm font-bold text-orange-800">{newEcommerceDSDeposit?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId25}
        onChange={(selectedId) => setBranchId25(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date25" dateRanges={dateRanges} setDateRanges={setDateRanges} />
    </form>
  </div>

  {/* Card 13 - Emerald */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-emerald-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-emerald-800">Total Income</h3>
    <p className="text-[11px] sm:text-sm font-bold text-emerald-800">{newtotalincome?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId12}
        onChange={(selectedId) => setBranchId12(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date12" dateRanges={dateRanges} setDateRanges={setDateRanges} />

    </form>
  </div>

		  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-rose-200">
		    <div className="mb-1 flex items-start justify-between gap-2 sm:mb-2">
		      <h3 className="text-[10px] sm:text-xs font-semibold leading-tight text-rose-800">First Login Bonus Expense</h3>
		      <button
		        type="button"
		        onClick={openFirstLoginBonusModal}
		        className="rounded-full bg-white/70 p-1 text-rose-800 hover:bg-white"
		        title="View first login bonus details"
		      >
		        <FaEye className="text-xs sm:text-sm" />
		      </button>
		    </div>
		    <p className="text-[11px] sm:text-sm font-bold text-rose-800">{newFirstLoginBonusExpense?.toLocaleString('en-US') || 0}</p>
	    <form className="flex flex-col gap-1 mt-1">
	      <Select2
	        label="Branch"
	        options={branchOptions}
	        value={branchId26}
	        onChange={(selectedId) => setBranchId26(selectedId)}
	      />
	      <DashboardDateRangeFields rangeKey="date26" dateRanges={dateRanges} setDateRanges={setDateRanges} />
	    </form>
	  </div>

		  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-orange-200">
		    <div className="mb-1 flex items-start justify-between gap-2 sm:mb-2">
		      <h3 className="text-[10px] sm:text-xs font-semibold leading-tight text-orange-800">Transaction Bonus Expense</h3>
		      <button
		        type="button"
		        onClick={openTransactionBonusModal}
		        className="rounded-full bg-white/70 p-1 text-orange-800 hover:bg-white"
		        title="View transaction bonus details"
		      >
		        <FaEye className="text-xs sm:text-sm" />
		      </button>
		    </div>
		    <p className="text-[11px] sm:text-sm font-bold text-orange-800">{newTransactionBonusExpense?.toLocaleString('en-US') || 0}</p>
	    <form className="flex flex-col gap-1 mt-1">
	      <Select2
	        label="Branch"
	        options={branchOptions}
	        value={branchId27}
	        onChange={(selectedId) => setBranchId27(selectedId)}
	      />
	      <DashboardDateRangeFields rangeKey="date27" dateRanges={dateRanges} setDateRanges={setDateRanges} />
		    </form>
		  </div>

		  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-emerald-200">
		    <div className="mb-1 flex items-start justify-between gap-2 sm:mb-2">
		      <h3 className="text-[10px] sm:text-xs font-semibold leading-tight text-emerald-800">SB Referral Incentive Expense</h3>
		      <button
		        type="button"
		        onClick={openReferralIncentiveModal}
		        className="rounded-full bg-white/70 p-1 text-emerald-800 hover:bg-white"
		        title="View SB referral incentive details"
		      >
		        <FaEye className="text-xs sm:text-sm" />
		      </button>
		    </div>
		    <p className="text-[11px] sm:text-sm font-bold text-emerald-800">{referralIncentiveExpense?.toLocaleString('en-US') || 0}</p>
	    <form className="flex flex-col gap-1 mt-1">
	      <Select2
	        label="Branch"
	        options={branchOptions}
	        value={branchId30}
	        onChange={(selectedId) => setBranchId30(selectedId)}
	      />
	      <DashboardDateRangeFields rangeKey="date30" dateRanges={dateRanges} setDateRanges={setDateRanges} />
		    </form>
		  </div>

	  {/* Card 14 - Violet */}
	  <div className="relative p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-violet-200">
	         {/* Transaction Statement Icon (Top-right Corner) */}
	  <Link to="/expenditurereport" className="absolute top-2 right-2 text-lime-800 hover:text-lime-900">
	  <p className="text-sm md:text-sm">View Expenditure</p>
	  </Link>
	    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-violet-800">Total Expenses</h3>
	    <p className="text-[11px] sm:text-sm font-bold text-violet-800">{ newtotalexpenditure?.toLocaleString('en-US') || 0}</p>
	    <form className="flex flex-col gap-1 mt-1">
	      <Select2
	        label="Branch"
	        options={branchOptions}
	        value={branchId13}
	        onChange={(selectedId) => setBranchId13(selectedId)}
	      />
	      <DashboardDateRangeFields rangeKey="date13" dateRanges={dateRanges} setDateRanges={setDateRanges} />
	  
	    </form>
		  </div>

		  {/* Card 15 - Fuchsia */}
  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-fuchsia-200">
    <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-fuchsia-800">Profit</h3>
    <p className="text-[11px] sm:text-sm font-bold text-fuchsia-800">{profitLoading ? 'Loading…' : profitError ? 'Unavailable' : profit == null ? '—' : newprofit.toLocaleString('en-US')}</p>
    {profitError && <p role="alert" className="mt-1 text-xs text-red-700">{profitError}</p>}
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId14}
        onChange={(selectedId) => setBranchId14(selectedId)}
      />
      <DashboardDateRangeFields rangeKey="date14" dateRanges={dateRanges} setDateRanges={setDateRanges} />
  
    </form>
  </div>

  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-red-200">
    <div className="mb-1 flex items-start justify-between gap-2 sm:mb-2">
      <h3 className="text-[10px] sm:text-xs font-semibold leading-tight text-red-800">DS Non-paying Customers</h3>
      <button
        type="button"
        onClick={() => setIsNonPayingDSModalOpen(true)}
        className="rounded-full bg-white/70 p-1 text-red-800 hover:bg-white"
        title="View DS non-paying customers"
      >
        <FaEye className="text-xs sm:text-sm" />
      </button>
    </div>
    <p className="text-[11px] sm:text-sm font-bold text-red-800">{nonPayingDSReport?.count?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId28}
        onChange={(selectedId) => setBranchId28(selectedId)}
      />
      <select
        value={nonPayingPeriod}
        onChange={(event) => setNonPayingPeriod(event.target.value)}
        className="rounded-md border border-red-200 bg-white/80 px-2 py-1 text-[10px] text-red-900"
      >
        <option value="14">2 weeks</option>
        <option value="30">30 days</option>
      </select>
    </form>
  </div>

  <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-sky-200">
    <div className="mb-1 flex items-start justify-between gap-2 sm:mb-2">
      <h3 className="text-[10px] sm:text-xs font-semibold leading-tight text-sky-800">SB Non-paying Customers</h3>
      <button
        type="button"
        onClick={() => setIsNonPayingSBModalOpen(true)}
        className="rounded-full bg-white/70 p-1 text-sky-800 hover:bg-white"
        title="View SB non-paying customers"
      >
        <FaEye className="text-xs sm:text-sm" />
      </button>
    </div>
    <p className="text-[11px] sm:text-sm font-bold text-sky-800">{nonPayingSBReport?.count?.toLocaleString('en-US') || 0}</p>
    <form className="flex flex-col gap-1 mt-1">
      <Select2
        label="Branch"
        options={branchOptions}
        value={branchId29}
        onChange={(selectedId) => setBranchId29(selectedId)}
      />
      <select
        value={nonPayingPeriod}
        onChange={(event) => setNonPayingPeriod(event.target.value)}
        className="rounded-md border border-sky-200 bg-white/80 px-2 py-1 text-[10px] text-sky-900"
      >
        <option value="14">2 weeks</option>
        <option value="30">30 days</option>
      </select>
    </form>
  </div>

  <Link to="/product-action-requests" className="block">
    <div className="p-1.5 sm:p-3 rounded-lg shadow-md ring-1 ring-white/70 bg-emerald-200 hover:bg-emerald-300 transition">
      <h3 className="text-[10px] sm:text-xs font-semibold mb-1 sm:mb-2 leading-tight text-emerald-800">Product Action Requests</h3>
      <p className="text-base sm:text-xl font-bold text-emerald-900">{productActionCount.toLocaleString()}</p>
      <p className="mt-2 text-xs font-semibold text-emerald-700">View paid product requests</p>
    </div>
  </Link>
  <BackofficeProductDeliveryCards />

</div>

<EcommerceDepositDetailsModal
  isOpen={isEcommerceDepositModalOpen}
  onClose={() => setIsEcommerceDepositModalOpen(false)}
  title="Ecommerce Deposit Details"
  transactions={ecommerceDepositReport}
  showBranch
  showStaff
/>
<EcommerceDepositDetailsModal
  isOpen={isFWWithdrawalModalOpen}
  onClose={() => setIsFWWithdrawalModalOpen(false)}
  title="FW Withdrawal Details"
  transactions={fwWithdrawalReport}
  showBranch
  showStaff
/>
<EcommerceDepositDetailsModal
  isOpen={isDSWithdrawalModalOpen}
  onClose={() => setIsDSWithdrawalModalOpen(false)}
  title="DS Withdrawal Details"
  transactions={dsWithdrawalReport}
  showPackage
  showAccountNumber
  showDSAccountNumber
  showAccountType
  showBalance
  showBranch
  showStaff
/>
<EcommerceDepositDetailsModal
  isOpen={isEcommerceDSDepositModalOpen}
  onClose={() => setIsEcommerceDSDepositModalOpen(false)}
  title="Customer DS Deposit Details"
  transactions={ecommerceDSDepositReport}
  showPackage
  showAccountNumber
  showDSAccountNumber
  showAccountType
  showBalance
  showBranch
  showStaff
/>
<BonusExpenseDetailsModal
  isOpen={isFirstLoginBonusModalOpen}
  onClose={() => setIsFirstLoginBonusModalOpen(false)}
  title="First Login Bonus Customers"
  rows={firstLoginBonusReport}
  loading={bonusDetailsLoading}
/>
<BonusExpenseDetailsModal
  isOpen={isTransactionBonusModalOpen}
  onClose={() => setIsTransactionBonusModalOpen(false)}
  title="Transaction Bonus Customers"
  rows={transactionBonusReport}
  loading={bonusDetailsLoading}
/>
<BonusExpenseDetailsModal
  isOpen={isReferralIncentiveModalOpen}
  onClose={() => setIsReferralIncentiveModalOpen(false)}
  title="SB Referral Incentive Customers"
  rows={referralIncentiveReport}
  loading={bonusDetailsLoading}
  showReferralColumns
/>
<NonPayingCustomersModal
  isOpen={isNonPayingDSModalOpen}
  onClose={() => setIsNonPayingDSModalOpen(false)}
  title={`DS Non-paying Customers (${nonPayingPeriod === "30" ? "30 days" : "2 weeks"})`}
  customers={nonPayingDSReport.customers || []}
  loading={nonPayingLoading}
/>
<NonPayingCustomersModal
  isOpen={isNonPayingSBModalOpen}
  onClose={() => setIsNonPayingSBModalOpen(false)}
  title={`SB Non-paying Customers (${nonPayingPeriod === "30" ? "30 days" : "2 weeks"})`}
  customers={nonPayingSBReport.customers || []}
  loading={nonPayingLoading}
/>
</div>

  );
};

export default Dashboard;
