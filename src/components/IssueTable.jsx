import React from "react"
class IssueRow extends React.Component{
    render(){
        const issue = this.props.issue;
    return(
    <>
        <tr>
            <td>{issue.id}</td>
            <td>{issue.status}</td>
            <td>{issue.owner}</td>
            <td>{issue.created.toString()}</td>
            <td>{issue.effort}</td>
            <td>{issue.due_date}</td>
            <td>{issue.title}</td>
            
        </tr>
    </>);
    }
}

class IssueTable extends React.Component{
    render(){
        const issueRows = this.props.issues.map(issue=>
            <IssueRow key ={issue.id} issue={issue} />
        );
        return(
            
            <>
            <table border={1} >
                <thead>
                    <tr>
                    <td>Id</td>
                    <td>Title</td>
                    <td>Owner</td>
                    <td>Created</td>
                    <td>Effort</td>
                    <td>Due date</td>
                    <td>Title</td>
                    </tr>
                </thead>
                <tbody>
                    {issueRows}
                </tbody>
            </table>
            </>
        )
    }
}
export default IssueTable 