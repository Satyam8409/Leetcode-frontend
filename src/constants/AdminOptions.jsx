import { Plus, Edit, Trash2 } from 'lucide-react';

export const adminOptions=[
    {
        id: 'create',
        title: 'Create Problem',
        description: 'Add a new coding problem to the platform',
        icon: Plus,
        color: 'btn-success',
        bgColor: 'bg-success/10',
        route: '/admin/create'
    },
    {
        id: 'update',
        title: 'Update Problem',
        description: 'Edit existing problems and their details',
        icon: Edit,
        color: 'btn-warning',
        bgColor: 'bg-warning/10',
        route: '/admin/update'
    },
    {
        id: 'delete',
        title: 'Delete Problem',
        description: 'Remove problems from the platform',
        icon: Trash2,
        color: 'btn-error',
        bgColor: 'bg-error/10',
        route: '/admin/delete'
    }
];