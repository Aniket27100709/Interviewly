import { generateInterviewReport,getAllInterviewReports,getInterviewReportByID ,generateResumePdf} from "../services/interview.api";
import { useContext,useEffect } from "react";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router";

export const useInterview=()=>{
    const context=useContext(InterviewContext);
    const {interviewId}=useParams();
    if(!context){
        throw new Error("useInterview must be used within an InterviewProvider")
    }
    const { loading, setLoading, report, setReport, reports, setReports, error, setError } = context

    const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        setError(null)
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            if (!response?.interviewReport) {
                throw new Error(response?.message || "The server did not return an interview report.")
            }
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            setError(error.response?.data?.message || error.message || "Could not generate the interview report.")
            throw error
        } finally {
            setLoading(false)
        }
    }

    const getReportById = async (interviewId) => {
        setLoading(true)
        setError(null)
        try {
            const response = await getInterviewReportByID(interviewId)
            if (!response?.interviewReport) {
                throw new Error(response?.message || "The server did not return an interview report.")
            }
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            setError(error.response?.data?.message || error.message || "Could not load the interview report.")
            throw error
        } finally {
            setLoading(false)
        }
    }

    const getReports = async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await getAllInterviewReports()
            if (!Array.isArray(response?.interviewReports)) {
                throw new Error(response?.message || "The server did not return the interview reports.")
            }
            setReports(response.interviewReports)
            return response.interviewReports
        } catch (error) {
            setError(error.response?.data?.message || error.message || "Could not load your interview reports.")
            throw error
        } finally {
            setLoading(false)
        }
    }

    const getResumePdf = async (interviewReportId) => {
        setLoading(true)
        let response = null
        try {
            response = await generateResumePdf({ interviewReportId })
            const url = window.URL.createObjectURL(new Blob([ response ], { type: "application/pdf" }))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
        }
        catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (interviewId) {
            getReportById(interviewId).catch((requestError) => {
                console.error("Could not load interview report:", requestError)
            })
        } else {
            getReports().catch((requestError) => {
                console.error("Could not load interview reports:", requestError)
            })
        }
    }, [ interviewId ])

    return { loading, report, reports, error, generateReport, getReportById, getReports, getResumePdf }   
}