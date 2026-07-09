import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FormationSelect from './FormationSelect';

describe('FormationSelect', () => {
  const options = ['4-4-2', '4-3-3', '3-5-2'];

  it('renders an option for every formation name', () => {
    render(<FormationSelect value="4-4-2" options={options} onChange={() => {}} />);
    const select = screen.getByRole('combobox');
    expect(select.value).toBe('4-4-2');
    for (const name of options) {
      expect(screen.getByRole('option', { name })).toBeInTheDocument();
    }
  });

  it('calls onChange with the newly selected formation name', async () => {
    const onChange = vi.fn();
    render(<FormationSelect value="4-4-2" options={options} onChange={onChange} />);

    await userEvent.selectOptions(screen.getByRole('combobox'), '3-5-2');

    expect(onChange).toHaveBeenCalledWith('3-5-2');
  });
});
