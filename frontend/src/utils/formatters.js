export const formatSalary = (salary) => {
    return new Intl.NumberFormat('en-CA', {
        style: 'currency',
        currency: 'CAD'
    }).format(salary);
};

export const formatDate = (date) => {
    if (!date) {
        return 'Not available';
    }

    return new Date(date).toLocaleDateString('en-CA', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC'
    });
};
