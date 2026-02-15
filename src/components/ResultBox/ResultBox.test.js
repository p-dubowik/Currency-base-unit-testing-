import '@testing-library/jest-dom/extend-expect';
import ResultBox from './ResultBox';
import { formatAmountInCurrency } from '../../utils/formatAmountInCurrency';
import { render, cleanup, screen } from '@testing-library/react';



  describe('Component ResultBox', () => {
    it('should render without crashing', () => {
        render(<ResultBox from="PLN" to='USD' amount={100} />);
    });
    cleanup();
    it('should render proper info about conversion when PLN -> USD', () => {

        const testCases = [
        { amount: 100, from: 'PLN', to: 'USD' },
        { amount: 20,  from: 'PLN', to: 'USD' },
        { amount: 200, from: 'PLN', to: 'USD' },
        { amount: 345, from: 'PLN', to: 'USD' },
        { amount: 711, from: 'PLN', to: 'USD' },
        ];

        for(const testObj of testCases){
            const amountValue = testObj.amount;
            const formattedAmountValue = formatAmountInCurrency(amountValue, 'PLN');
            const expectedOutput = Number(amountValue)/3.5;
            const formattedOutput = formatAmountInCurrency(expectedOutput, 'USD');

            render(<ResultBox from='PLN' to='USD' amount={amountValue} />)

            const mainDiv = screen.getByTestId('main-div');

            expect(mainDiv).toHaveTextContent(`${formattedAmountValue} = ${formattedOutput}`);

            cleanup();
        }
    });

    it('should render proper info about conversion when USD -> PLN', () => {
        const testCases = [
        { amount: 100, from: 'USD', to: 'PLN' },
        { amount: 20,  from: 'USD', to: 'PLN' },
        { amount: 200, from: 'USD', to: 'PLN' },
        { amount: 345, from: 'USD', to: 'PLN' },
        { amount: 711, from: 'USD', to: 'PLN' },
        ];

        for(const testObj of testCases){
            const amountValue = testObj.amount;
            const formattedAmountValue = formatAmountInCurrency(amountValue, 'USD');
            const expectedOutput = Number(amountValue)*3.5;
            const formattedOutput = formatAmountInCurrency(expectedOutput, 'PLN');

            render(<ResultBox from='USD' to='PLN' amount={amountValue} />)

            const mainDiv = screen.getByTestId('main-div');

            expect(mainDiv).toHaveTextContent(`${formattedAmountValue} = ${formattedOutput}`);

            cleanup();
        };
    });

    it('should render proper info about conversion of the same currency', () => {
        const testCases = [
            {amount: 100, from: 'PLN', to: 'PLN'},
            {amount: 7283, from: 'PLN', to: 'PLN'},
            {amount: 15, from: 'PLN', to: 'PLN'},
            {amount: 637, from: 'PLN', to: 'PLN'},
            {amount: 637, from: 'USD', to: 'USD'},
            {amount: 111, from: 'USD', to: 'USD'},
            {amount: 372, from: 'USD', to: 'USD'},
            {amount: 8932, from: 'USD', to: 'USD'},
        ];

        for(const testObj of testCases){
            const formattedAmountValue = formatAmountInCurrency(testObj.amount, testObj.from);
            const formattedOutput = formattedAmountValue;

            
            render(<ResultBox from={testObj.from} to={testObj.to} amount={testObj.amount}/>);
            const mainDiv = screen.getByTestId('main-div');

            expect(mainDiv).toHaveTextContent(`${formattedAmountValue} = ${formattedOutput}`);

            cleanup();
        };
    });
    it('should return Wrong value for negative values', () => {
        const testCases = [
        { amount: -100, from: 'USD', to: 'PLN' },
        { amount: -20,  from: 'USD', to: 'PLN' },
        { amount: -200, from: 'USD', to: 'PLN' },
        { amount: -345, from: 'USD', to: 'PLN' },
        { amount: -711, from: 'USD', to: 'PLN' },
        ];

        for(const testObj of testCases){
            const amountValue = testObj.amount;
            const formattedAmountValue = formatAmountInCurrency(amountValue, 'USD');
            const expectedOutput = Number(amountValue)*3.5;
            const formattedOutput = formatAmountInCurrency(expectedOutput, 'PLN');
            
            render(<ResultBox from='USD' to='PLN' amount={amountValue} />)
            
            const mainDiv = screen.getByTestId('main-div');
            console.log(mainDiv)

            expect(mainDiv).toHaveTextContent("Wrong value...");

            cleanup();
        };
    });
});