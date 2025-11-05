'use strict';

const commInput = document.getElementById('comm');
const xInput = document.getElementById('x');
const yInput = document.getElementById('y');
const zInput = document.getElementById('z');
const results = document.getElementById('results');  // Define results

function howMuch(comm, x, y, z) {
  // Basic validation
  if (isNaN(comm) || isNaN(x) || isNaN(y) || isNaN(z)) {
    return 'Please enter valid numbers in all fields.';
  }

  const lt = 100 * (x);  // Low Tour base price: $100? (adjust if needed)
  const mt = 250 * (y);  // Medium: $250?
  const gt = 2500 * (z); // Grand: $2500?
  const iva = 0.15;
  const gast = 0.2;
  const tax = 1 - (iva + gast);
  const gan = lt + mt + gt;
  const evc = (gan * (comm / 100));  // Sellers comm (assuming comm is % like 0.10 for 10%)
  const gan_tax = gan * tax;
  const gan_tax_evc = gan_tax - evc;

  return `Total NET sells: 
Grand Tour: 1 month $${gt.toFixed(2)}.
    In just 3 months of the year: $${(gt * 3).toFixed(2)}
    In just 6 months of the year: $${(gt * 6).toFixed(2)}
    In 12 months: $${(gt * 12).toFixed(2)}
Medium Tour: 1 month $${mt.toFixed(2)}.
    In just 3 months of the year: $${(mt * 3).toFixed(2)}
    In just 6 months of the year: $${(mt * 6).toFixed(2)}
    In 12 months: $${(mt * 12).toFixed(2)}
Low Tour: 1 month $${lt.toFixed(2)}.
    In just 3 months of the year: $${(lt * 3).toFixed(2)}
    In just 6 months of the year: $${(lt * 6).toFixed(2)}
    In 12 months: $${(lt * 12).toFixed(2)}

Euris Commission:
    In 1 month: $${evc.toFixed(2)}. 
    In 3 months: $${(evc * 3).toFixed(2)}. 
    In 12 months: $${(evc * 12).toFixed(2)}. 
    In 12 months (70%): $${(evc * 12 * 0.7).toFixed(2)}.
    Per month (70%): $${((evc * 12 * 0.7) / 12).toFixed(2)}.

NET Total minus sellers Comm:
    1 month: $${(gan - evc).toFixed(2)}
    3 months: $${((gan - evc) * 3).toFixed(2)}
    6 months: $${((gan - evc) * 6).toFixed(2)}
    12 months: $${((gan - evc) * 12).toFixed(2)}
----------------------
Total minus ${iva * 100}% IVA and ${gast * 100}% spends:
Grand Tour: 1 month $${(gt * tax).toFixed(2)}.
    In just 3 months of the year: $${((gt * tax) * 3).toFixed(2)}
    In just 6 months of the year: $${((gt * tax) * 6).toFixed(2)}
    In 12 months: $${((gt * tax) * 12).toFixed(2)}
Medium Tour: 1 month $${(mt * tax).toFixed(2)}.
    In just 3 months of the year: $${((mt * tax) * 3).toFixed(2)}
    In just 6 months of the year: $${((mt * tax) * 6).toFixed(2)}
    In 12 months: $${((mt * tax) * 12).toFixed(2)}
Low Tour: 1 month $${(lt * tax).toFixed(2)}.
    In just 3 months of the year: $${((lt * tax) * 3).toFixed(2)}
    In just 6 months of the year: $${((lt * tax) * 6).toFixed(2)}
    In 12 months: $${((lt * tax) * 12).toFixed(2)}

Sellers Commission minus tax:
    In 1 month: $${(evc * (1 - iva)).toFixed(2)}. 
    In 3 months: $${(evc * (1 - iva) * 3).toFixed(2)}. 
    In 12 months: $${(evc * (1 - iva) * 12).toFixed(2)}. 
    In 12 months (70%): $${(evc * (1 - iva) * 12 * 0.7).toFixed(2)}.
    Per month (70%): $${((evc * (1 - iva) * 12 * 0.7) / 12).toFixed(2)}.

Total minus sellers Comm and tax:
    1 month: $${gan_tax_evc.toFixed(2)}
    3 months: $${(gan_tax_evc * 3).toFixed(2)}
    6 months: $${(gan_tax_evc * 6).toFixed(2)}
    12 months: $${(gan_tax_evc * 12).toFixed(2)}`;
}

const button = document.getElementById('btn');
button.addEventListener('click', function(event) {
  event.preventDefault();  // Stop form submission/refresh
  const commVal = parseInt(commInput.value, 10) || 0;
  const xVal = parseInt(xInput.value, 10) || 0;
  const yVal = parseInt(yInput.value, 10) || 0;
  const zVal = parseInt(zInput.value, 10) || 0;
  results.innerHTML = '<pre>' + howMuch(commVal, xVal, yVal, zVal) + '</pre>';  // <pre> preserves formatting
});
