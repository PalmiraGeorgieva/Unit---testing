import { expect, should } from "chai";
import { PaymentPackage } from "../paymentPackage.js";

describe('PaymentPackage', () => {
    describe('constructor and defaults', () => {
        it('should initialize with correct name and value', () => {
        const p = new PaymentPackage('HR Service', 1500);
        expect(p.name).to.equal('HR Service');
        expect(p.value).to.equal(1500);
        expect(p.VAT).to.equal(20);
        expect(p.active).to.be.true;
       }); 

    })
    
    describe('name property', () => {
        it('should throw if value is not a number', () => {
            expect(() => new PaymentPackage(5, 100)).to.throw('Name must be a non-empty string');
        
       });
       it('should throw if value is a string', () => {
            expect(() => new PaymentPackage('', 100)).to.throw('Name must be a non-empty string');
       });
    });

    describe('value property', () => {

        it('should throw if value is not a number', () => {
           expect(() => new PaymentPackage('IT', '100')).to.throw('Value must be a non-negative number');
        });
        it('should throw if value is negative number', () => {
           expect(() => new PaymentPackage('IT', -50)).to.throw('Value must be a non-negative number');
        });
        it('should accept 0 as valid value', () => {
           const p = new PaymentPackage('IT', 0);
           expect(p.value).to.equal(0)
        });
    });
    describe('VAT property', () => {
        it('should throw if VAT is not a number', () => {
          const p = new PaymentPackage('HR', 100);
          expect(() => p.VAT = '20').to.throw('VAT must be a non-negative number');

        });
        it('should throw if VAT is negative', () => {
          const p = new PaymentPackage('HR', 100);
          expect(() => p.VAT = -1).to.throw('VAT must be a non-negative number');
        
        });
        it('should set VAT correctly', () => {
          const p = new PaymentPackage('HR', 100);
          p.VAT = 10
          expect(p.VAT).to.equal(10)
        })
    });
   describe('active property', () => {
       it('should throw if active is not a boolean', () => {
          const p = new PaymentPackage('HR', 100)
          expect(() => p.active = 'yes').to.throw('Active status must be a boolean')
        });
       it('should set active correctly', () => {
          const p = new PaymentPackage('HR', 100)
          p.active = false;
          expect(p.active).to.be.false;
       });
    });
    describe('toString()', () => {
        it('should return correct string when active', () => {
          const p = new PaymentPackage('HR', 100);
          const expected = [
            'Package: HR',
            '- Value (excl. VAT): 1000',
            '- Value (VAT 20%): 1200'
          ].join('\n')
          expect(p.toString()).to.equal(expected)
        });
        it('should return correct string when inactive', () => {
          const p = new PaymentPackage('Finance', 500);
          p.active = false;
          const expected = [
            'Package: Finance (inactive)',
            '- Value (excl. VAT): 500',
            '- Value (VAT 20%): 600'
          ].join('\n')
         expect(p.toString()).to.equal(expected)
        });
    });
});