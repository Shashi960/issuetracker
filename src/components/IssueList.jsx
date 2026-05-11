import React from "react"
import IssueFilter from "./IssueFilter";
import IssueAdd from './IssueAdd';
import IssueTable from './IssueTable';

const initialIssues =[
  {
    id:1,status:'New',owner:'Ravan',effort :5,created:new Date('2018-08-05'),due_date:"thu Aug 30 2020",title:"Error in the console"
  },
  {
    id:2,status:'Assigned',owner:'Rava',effort:3,created:new Date('2020-09-06'),due_date:"thu sep 10 2020",title:"Error in the Browser"
  },
];

class IssueList extends React.Component{
    constructor(){
        super();
        this.state = { issues : [] };
        this.createIssue = this.createIssue.bind(this);
    }

    componentDidMount(){
        this.loadData();
    }

    loadData(){
        setTimeout(()=>{
            this.setState({ issues : initialIssues });
        },500);
    }

    createIssue(issue) {
    issue.id = this.state.issues.length + 1;
    issue.created = new Date();
    const newIssues = this.state.issues.slice();
  }
    render(){
        return(
            <React.Fragment>
                <h1>Issue Tracker</h1>
                <IssueFilter/>
                <hr/>
                <IssueTable issues = {this.state.issues}/>
                <hr/>
                <IssueAdd createIssue={this.createIssue} />
            </React.Fragment>
        );
    }
}
export default IssueList;
