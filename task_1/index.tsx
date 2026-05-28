import { Component, PureComponent } from 'react';


type IUser = {
    name: string
    age: number
}

type IProps = {
    user: IUser
}

// functional component
const FirstComponent = memo(({ name, age }: IUser) => (
    <div>
        my name is {name}, my age is {age}
    </div>
))

// functional component
// Этот компонент является необязательным для выполнения задания, но продемонстрирует глубину знаний в React.

function areEqual(prev: IProps, next: IProps): boolean {
    const prevProps = prev.user;
    const nextProps = next.user;

    if (prevProps === nextProps) return true;

    return prevProps.name === nextProps.name && prevProps.age === nextProps.age;
}
const SecondComponent = memo(({ user: { name, age } }: IProps) => (
    <div>
        my name is {name}, my age is {age}
    </div>
), areEqual)

// class component
class ThirdComponent extends PureComponent<IUser> {
    render() {
        return (
            <div>
                my name is {this.props.name}, my age is {this.props.age}
            </div>
        )
    }
}

// class component
class FourthComponent extends Component<IProps> {
    shouldComponentUpdate(nextProps: IProps) {
        return (
            this.props.user.name !== nextProps.user.name ||
            this.props.user.age !== nextProps.user.age
        );
    }

    render() {
        console.log("FourthComponent has been updated");
        return (
            <div>
                my name is {this.props.user.name}, my age is {this.props.user.age}
            </div>
        );
    }
}