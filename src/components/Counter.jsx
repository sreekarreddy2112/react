import { Component } from "react";

export class Counter extends Component{
    constructor(){
        super();

        this.state = {
            count:0
        }

    }
    increment=()=>{
        this.setState({count:this.state.count+1})
    }
    decrement=()=>{
        this.setState({count:this.state.count-1})
    }
    render(){
        return(
            <>
            <center>
            <h1>This is class component </h1>
            <h2> count value:{this.state.count}h1</h2>
            <button className="btn btn-primary m-2" onClick={this.increment}>Increment</button>
            <button className="btn btn-danger m-2" onClick={this.decrement}>Decrement</button>
            </center>
            </>
        );
    };
};