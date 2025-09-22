import { useLoaderData } from "react-router-dom";

const JobDetails = () => {

  const jobDetails = useLoaderData();
  
  return (
    <div className="job-details">
      <p><b>Job Title:</b>{jobDetails.title}</p>
      <p><b>Salary:</b>{jobDetails.salary}</p>
      <p><b>Job Location:</b>{jobDetails.location}</p>
      <p><b>Description:</b>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id adipisci cumque necessitatibus nesciunt. Necessitatibus impedit, itaque iste sunt distinctio eveniet error numquam quae perferendis reiciendis ex, repellat libero. Esse, incidunt?</p>
      <button>Apply Now</button>
    </div>
  )
}

export default JobDetails;

export const JobDetailsLoader = async ({params}) =>{
    const {id} = params;
    const res = await fetch("http://localhost:5000/jobs/" + id);
    if (!res.ok) {
      throw Error("Could not find job details!.");
    }
    return res.json();
}